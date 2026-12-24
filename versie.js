const repository = 'https://github.com/ReelStreamer/ReelStreamer'
const raw = 'https://raw.githubusercontent.com/ReelStreamer/ReelStreamer/'
const feed = file => raw + 'website-data/' + file + '?t=' + Math.floor(Date.now()/60000)
const current = fetch(feed('versie.json')).then(r => r.json()).then(v => {
  if(!/^[a-f0-9]{40}$/.test(v.sha)) return
  function update(selector,label,path){
    document.querySelectorAll(selector).forEach(a => {
      a.querySelector('b').textContent = label
      a.href = repository + path
    })
  }
  update('#commit',v.sha.slice(0,7),'/commit/'+v.sha)
  for(const [selector,tag] of [['.stable',v.stable],['#preview',v.preview]]){
    if(tag) update(selector,tag,'/releases/tag/'+encodeURIComponent(tag))
  }
  if(v.sha === '2bc49e3734ae219e57c64eb6bcee9f05ee760d32') return
  document.querySelectorAll('[data-pdf]').forEach(a => a.href = feed('ReelStreamer-handleiding.pdf'))
  return v
}).catch(() => null)
