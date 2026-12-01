import { copy } from './content.js'
import { page, workCards, caseView } from './view.js'
import { mountImprint } from './imprint.js'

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
let priorFocus=null,observer
function revealCards() {
  observer?.disconnect()
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return
  observer=new IntersectionObserver(items=>{for(const item of items)if(item.isIntersecting){
    observer.unobserve(item.target)
    item.target.animate([{opacity:.48,transform:'translateY(17px)'},{opacity:1,transform:'none'}],{duration:520,easing:'cubic-bezier(.2,.72,.2,1)'})
  }},{threshold:.08})
  gallery.querySelectorAll('.feature').forEach(el=>observer.observe(el))
}
document.querySelector('.filters').addEventListener('click',e=>{
  const button=e.target.closest('button[data-filter]');if(!button)return
  const filter=button.dataset.filter
  document.querySelectorAll('[data-filter]').forEach(el=>el.setAttribute('aria-pressed',String(el===button)))
  gallery.innerHTML=workCards(lang,filter)
  revealCards()
})
gallery.addEventListener('click',e=>{
  const link=e.target.closest('[data-case]')
  if(!link||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||!dialog.showModal)return
  const contents=caseView(link.dataset.case,lang)
  if(!contents)return
  e.preventDefault();priorFocus=link;dialog.innerHTML=contents
  dialog.showModal();dialog.scrollTop=0;document.body.classList.add('reading-project')
})
dialog.addEventListener('click',e=>{if(e.target===dialog||e.target.closest('.case-close'))dialog.close()})
dialog.addEventListener('close',()=>{document.body.classList.remove('reading-project');dialog.innerHTML='';priorFocus?.focus({preventScroll:true})})
document.addEventListener('error',e=>{if(e.target instanceof HTMLImageElement && e.target.closest('.project-art'))e.target.hidden=true},true)
revealCards()
mountImprint(document.querySelector('.imprint-object'),document.querySelector('#imprint-angle'))
