const nav = document.querySelector('aside nav')
const search = document.querySelector('#zoek')
const content = document.querySelector('#inhoud')
const footer = content.querySelector('footer')
let articles, links, texts
function filter(){
  const words = search.value.toLowerCase().trim().split(/\s+/)
  links.forEach((a,i) => a.hidden = !words.every(w => texts[i].includes(w)))
  for(const group of nav.children){
    group.hidden = !group.querySelector('a:not([hidden])')
    group.open = !group.hidden && (!!words[0] || !!group.querySelector('[aria-current]'))
  }
  document.querySelector('[role=status]').hidden = links.some(a => !a.hidden)
}
function show(){
  const i = Math.max(0,articles.findIndex(a => a.id === location.hash.slice(1)))
  articles.forEach((a,j) => {
    a.hidden = i !== j
    if(i === j) links[j].setAttribute('aria-current','page')
    else links[j].removeAttribute('aria-current')
  })
  document.title = links[i].textContent + ' · ReelStreamer'
  for(const [id,n] of [['vorige',i-1],['volgende',i+1]]){
    const a = document.getElementById(id)
    a.hidden = !links[n]
    if(!a.hidden){
      a.href = links[n].href
      a.textContent = n<i ? '← '+links[n].textContent : links[n].textContent+' →'
    }
  }
  filter()
}
function index(){
  articles = [...content.querySelectorAll('article')]
  links = [...nav.querySelectorAll('a')]
  texts = articles.map(a => a.textContent.toLowerCase())
  search.placeholder = 'Zoek in '+links.length+' onderwerpen'
  show()
}
search.oninput = filter
window.onhashchange = () => {show();window.scrollTo(0,0)}
index()

// Alleen bekende opmaak, interne verwijzingen en afbeeldingen uit de app overnemen.
function clean(node,base){
  if(node.nodeType === 3) return document.createTextNode(node.data)
  const el = document.createElement(['P','STRONG','UL','OL','LI','H2','DIV','IMG','A','BR','EM','CODE'].includes(node.tagName) ? node.localName : 'span')
  if(node.classList?.contains('d-print-none')) el.hidden = true
  const path = node.getAttribute?.(node.tagName === 'A' ? 'href' : 'src') || ''
  if(node.tagName === 'A' && /^#[\w-]+$/.test(path)) el.href = path
  if(/^beelden\/[\w-]+\.png$/.test(path)){
    if(node.tagName === 'A') el.href = base + path
    if(node.tagName === 'IMG'){
      el.loading = 'lazy'
      el.alt = node.alt
      el.src = base + path
    }
  }
  for(const child of node.childNodes) el.append(clean(child,base))
  return el
}
async function refresh(v){
  if(!v) return
  const docs = await (await fetch(feed('gids.json'))).json()
  if(!docs.length || !docs.every(d => /^[\w-]+$/.test(d.id))) return
  const groups = new Map()
  const pages = docs.map((d,i) => {
    if(!groups.has(d.groep)){
      const group = document.createElement('details')
      group.append(document.createElement('summary'))
      group.firstChild.textContent = d.groep
      groups.set(d.groep,group)
    }
    const a = document.createElement('a')
    a.href = '#'+d.id
    a.textContent = d.titel
    groups.get(d.groep).append(a)
    const page = document.createElement('article')
    page.id = d.id
    const template = document.createElement('template')
    template.innerHTML = d.html
    page.innerHTML = '<small></small><h1></h1>'
    page.firstChild.textContent = d.groep+' · '+(i+1)+' / '+docs.length
    page.lastChild.textContent = d.titel
    page.append(clean(template.content,raw+v.sha+'/web/src/views/documentatie/'))
    return page
  })
  nav.replaceChildren(...groups.values())
  content.replaceChildren(...pages,footer)
  index()
}
current.then(refresh).catch(() => console.warn('Lokale handleiding in gebruik'))
