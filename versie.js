const repository = 'https://github.com/ReelStreamer/ReelStreamer'
const raw = 'https://raw.githubusercontent.com/ReelStreamer/ReelStreamer/'
const feed = file => raw + 'website-data/' + file + '?t=' + Math.floor(Date.now()/60000)
const current = fetch(feed('versie.json')).then(r => r.json()).then(v => {
  if(!/^[a-f0-9]{40}$/.test(v.sha)) return
  function update(selector,label,path){
    document.querySelectorAll(selector).forEach(a => {
      const version = a.querySelector('b')
      if(version) version.textContent = label
      a.href = repository + path
    })
  }
  update('#commit',v.sha.slice(0,7),'/commit/'+v.sha)
  for(const [selector,tag] of [['.stable',v.stable],['#preview',v.preview]]){
    const match = /^(?:pc-)?v(\d+(?:\.\d+)+)$/.exec(tag)
    if(!match) continue
    const base = '/releases/download/'+tag+'/reelstreamer-'
    update(selector,tag,base+match[1]+'-x64.msi')
    if(selector === '.stable'){
      for(const player of ['kodi','plex']){
        update('[data-plugin="'+player+'"]',tag,
          '/releases/download/'+tag+'/plugin-'+player+'streamer-'+match[1]+'.zip')
      }
      document.querySelectorAll('[data-file]').forEach(a => {
        a.href = repository + base + tag + '-' + a.dataset.file
      })
    }
  }
  if(v.sha === '2bc49e3734ae219e57c64eb6bcee9f05ee760d32') return
  document.querySelectorAll('[data-pdf]').forEach(a => a.href = feed('ReelStreamer-handleiding.pdf'))
  return v
}).catch(() => null)

const jellyfin = document.querySelectorAll('[data-plugin="jellyfin"]')
if(jellyfin.length){
  fetch('https://raw.githubusercontent.com/ReelStreamer/ReelRecievers/main/JellyfinReelReciever/manifest.json',{cache:'no-cache'})
    .then(response => response.json())
    .then(manifest => {
      const plugin = manifest.find(entry => entry.name === 'JellyfinReelReciever')
      const asset = plugin?.versions?.[0]?.sourceUrl
      if(asset?.startsWith('https://github.com/ReelStreamer/ReelRecievers/releases/download/') && asset.endsWith('.zip')){
        jellyfin.forEach(link => link.href = asset)
      }
    }).catch(() => console.warn('Jellyfin gebruikt de meegeleverde downloadlink'))
}
