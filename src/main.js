import { page, sections } from './view.js'
import { bindArchitecture } from './architecture.js'
import { copy } from './content.js'

const root = document.getElementById('root')
const doc = document.documentElement
const aliases = { top: 'home', main: 'home', archive: 'work', products: 'work', process: 'about' }
const capabilities = ['product', 'ai', 'design', 'cloud', 'data']

function readRoute() {
  const url = new URL(location.href)
  const lang = url.searchParams.get('lang') === 'fa' ? 'fa' : 'en'
  const projects = copy[lang].projects
  const legacy = url.searchParams.get('project')
  let route = url.hash.slice(1)
  if (legacy && (!route || route === 'work') && projects.some(p => p.id === legacy)) {
    route = 'work/' + legacy
    url.searchParams.delete('project')
    url.hash = route
    history.replaceState(history.state, '', url)
  }
  route = Object.hasOwn(aliases, route) ? aliases[route] : route || 'home'
  const [section, entry, extra] = route.split('/')
  if (section === 'work' && projects.some(p => p.id === entry) && !extra) return { lang, route }
  if (section === 'services' && capabilities.includes(entry) && !extra) return { lang, route }
  return { lang, route: sections.includes(section) ? section : 'home' }
}

function setTitle(lang, route) {
  const t = copy[lang]
  const [part, id] = route.split('/')
  const title = { home: '', work: t.work, services: t.services, about: t.about, contact: t.contact }[part]
  const projectName = part === 'work' && id && root.querySelector('h1')?.textContent
  const studio = lang === 'en' ? 'Naqsh Digital Studio' : 'استودیوی دیجیتال نقش'
  document.title = route === 'home' ? t.title : (projectName || title) + ' · ' + studio
}

let active = ''
let introTimer
function finishIntro() {
  clearTimeout(introTimer)
  doc.classList.add('has-drafted')
  try { sessionStorage.setItem('naqsh-drawing-seen', '1') } catch { /* Storage is optional. */ }
}
let unbind
function render() {
  const { lang, route } = readRoute()
  const key = lang + '/' + route
  if (key === active) return
  const moving = Boolean(active)
  if (moving) finishIntro()
  if (typeof unbind === 'function') unbind()
  doc.lang = lang === 'fa' ? 'fa-AF' : 'en'
  doc.dir = lang === 'fa' ? 'rtl' : 'ltr'
  if (moving || root.dataset.language !== lang || route !== 'home') root.innerHTML = page(lang, route)
  root.dataset.language = lang
  root.dataset.route = route
  setTitle(lang, route)
  unbind = route === 'home' ? bindArchitecture(root) : null
  if (moving) {
    root.querySelector('.sheet').classList.add('sheet-enter')
    const saved = history.state?.drawing
    const returning = saved?.key === key
    const origin = returning && [...root.querySelectorAll('a[href]')].find(link => link.getAttribute('href') === saved.link)
    const focusTarget = origin || root.querySelector('main')
    focusTarget.focus({ preventScroll: true })
    window.scrollTo({ top: returning ? saved.top : 0, behavior: 'instant' })
  }
  active = key
}
render()
introTimer = window.setTimeout(finishIntro, 2200)
window.addEventListener('hashchange', render)
root.addEventListener('click', event => {
  if (event.target.closest('.skip-link')) {
    event.preventDefault()
    root.querySelector('main').focus()
    return
  }
  const link = event.target.closest('a[href^="#"]')
  if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
    history.replaceState({ ...history.state, drawing: {
      key: active, link: link.getAttribute('href'), top: window.scrollY,
    } }, '')
  }
})
