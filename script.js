const get = id => document.getElementById(id)
const menu = get('menu')
const closeMenu = () => menu.setAttribute('aria-expanded','false')
menu.onclick = () => menu.setAttribute('aria-expanded',menu.getAttribute('aria-expanded') !== 'true')
get('links').onclick = closeMenu
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeMenu() })
const labels = [...document.querySelectorAll('[data-en]')]
labels.forEach(el => el.dataset.nl = el.textContent)
function language(lang){
  document.documentElement.lang = lang
  labels.forEach(el => el.textContent = el.dataset[lang])
  const next = lang === 'nl' ? 'en' : 'nl'
  get('taal').lang = next
  get('taal').textContent = next.toUpperCase()
  document.querySelector('[aria-pressed=true]').click()
}
document.querySelectorAll('[data-id]').forEach(btn => {
  btn.onclick = () => {
    document.querySelector('[aria-pressed=true]').setAttribute('aria-pressed',false)
    btn.setAttribute('aria-pressed',true)
    const id = btn.dataset.id
    get('lesson').href = 'handleiding/#' + id
    get('shot').alt = btn.firstElementChild.textContent
    get('caption').textContent = btn.lastElementChild.textContent
    get('shot').src = get('zoom').href = get('full').href = btn.dataset.src
  }
})
get('taal').onclick = () => {
  language(get('taal').lang)
  try { localStorage.setItem('language',document.documentElement.lang) } catch {}
}
try { if(localStorage.getItem('language') === 'en') language('en') } catch {}

// Raw GitHub toont YAML als tekst. Download het als bestand vanaf de eigen pagina.
get('compose').onclick = async event => {
  event.preventDefault()
  const source = event.currentTarget
  try {
    const response = await fetch(source.href)
    if(!response.ok) throw new Error(response.status)
    const link = document.createElement('a')
    link.href = URL.createObjectURL(await response.blob())
    link.download = source.download
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href),60000)
  } catch {
    location.href = source.href
  }
}
