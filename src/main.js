import { copy } from './content.js'
import { page, workCards, caseView, caseImage } from './view.js'
import { projects, scene } from './showcase.js'

const lang=new URLSearchParams(location.search).get('lang')==='fa'?'fa':'en'
const root=document.getElementById('root')
document.documentElement.lang=lang==='fa'?'fa-AF':'en'
document.documentElement.dir=lang==='fa'?'rtl':'ltr'
document.title=copy[lang].title
if(root.dataset.language!==lang) root.innerHTML=page(lang)
document.documentElement.classList.add('interactive')
const menu=document.querySelector('.menu-button'),nav=document.querySelector('.navigation')
function setMenu(open) {
  nav.classList.toggle('open',open)
  menu.setAttribute('aria-expanded',String(open))
}
menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'))
nav.addEventListener('click',()=>setMenu(false))
const header=document.querySelector('.header')
for(const type of ['pointerdown','focusin'])document.addEventListener(type,e=>{if(!header.contains(e.target))setMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){setMenu(false);menu.focus()}})
matchMedia('(min-width:781px)').addEventListener('change',e=>{if(e.matches)setMenu(false)})
const langLink=document.querySelector('.language')
langLink.addEventListener('click',()=>{const url=new URL(location.href);if(lang==='en')url.searchParams.set('lang','fa');else url.searchParams.delete('lang');langLink.href=url.href})
const gallery=document.querySelector('.gallery-results'),dialog=document.querySelector('.case-dialog')
let priorFocus = null
const stage = document.getElementById('project-stage')
const selector = document.querySelector('.project-selector')
let selectedProject = 'futsal'

function displayProject(id, animate = false) {
  if (!projects.includes(id) || selectedProject === id) return
  selectedProject = id
  stage.innerHTML = scene(id, lang)
  stage.classList.toggle('scene-change', animate)
  for (const link of selector.querySelectorAll('[data-project]')) {
    if (link.dataset.project === id) link.setAttribute('aria-current', 'true')
    else link.removeAttribute('aria-current')
  }
}
displayProject(new URL(location.href).searchParams.get('project'))
selector.addEventListener('click', event => {
  const link = event.target.closest('[data-project]')
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  const id = link.dataset.project
  if (id === selectedProject) return
  displayProject(id, true)
  const url = new URL(location.href)
  url.searchParams.set('project', id)
  history.pushState(null, '', url)
  if (stage.getBoundingClientRect().top < -80) stage.scrollIntoView({block:'start', behavior:'instant'})
  stage.focus({preventScroll:true})
})
window.addEventListener('popstate', () => {
  displayProject(new URL(location.href).searchParams.get('project') || 'futsal', true)
})
document.querySelector('.filters').addEventListener('click',e=>{
  const button=e.target.closest('button[data-filter]');if(!button)return
  const filter=button.dataset.filter
  document.querySelectorAll('[data-filter]').forEach(el=>el.setAttribute('aria-pressed',String(el===button)))
  gallery.innerHTML=workCards(lang,filter)
})
root.addEventListener('click',e=>{
  const link=e.target.closest('[data-case]')
  if(!link||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||!dialog.showModal)return
  const contents=caseView(link.dataset.case,lang)
  if(!contents)return
  e.preventDefault();priorFocus=link;dialog.innerHTML=contents
  dialog.showModal();dialog.scrollTop=0;document.body.classList.add('reading-project')
})
dialog.addEventListener('click', event => {
  if (event.target === dialog || event.target.closest('.case-close')) {
    dialog.close()
    return
  }
  const button = event.target.closest('[data-view]')
  if (!button || button.getAttribute('aria-pressed') === 'true') return
  const id = dialog.querySelector('.case-sheet').dataset.caseId
  dialog.querySelector('.case-frame').innerHTML = caseImage(id, Number(button.dataset.view), lang)
  for (const view of dialog.querySelectorAll('[data-view]')) {
    view.setAttribute('aria-pressed', String(view === button))
  }
})
dialog.addEventListener('close',()=>{document.body.classList.remove('reading-project');dialog.innerHTML='';priorFocus?.focus({preventScroll:true})})
