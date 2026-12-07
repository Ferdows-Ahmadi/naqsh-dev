import { bindArchitecture } from './architecture.js'
import { bindInquiry } from './inquiry.js'
import { directory, legacyRoute, legacyAnchor } from './routes.js'
import { measurePage } from './measurement.js'
import { inferLanguage, languages, languageKey, themeKey } from './locale.js'

const root=document.getElementById('root')
const {route,language,base}=root.dataset
const url=new URL(location.href)
const siteBase=new URL(base,url)
const localeParam=url.searchParams.get('lang')
const oldHash=legacyRoute(url.hash)
const oldProject=url.searchParams.get('project')
const oldCase=oldProject && legacyRoute('work/'+oldProject)
const stored=key=>{try{return localStorage.getItem(key)}catch{return null}}
const save=(key,value)=>{try{localStorage.setItem(key,value)}catch{ /* Browser storage may be disabled. */ }}

function redirect(target,lang,hash=url.hash) {
  const dest=new URL(directory(target,lang)||'./',siteBase)
  for(const [key,value] of url.searchParams)if(key!=='lang'&&key!=='project')dest.searchParams.append(key,value)
  dest.hash=hash
  if(dest.href===url.href)return false
  location.replace(dest.href)
  return true
}

function preferredLanguage(){
  let timeZone=''
  try{timeZone=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch{ /* Browser locale is optional. */ }
  return inferLanguage({saved:stored(languageKey),preferences:navigator.languages||[navigator.language],timeZone})
}

function routeRequest(){
  const manual=languages.includes(localeParam)
  if(manual)save(languageKey,localeParam)
  const lang=manual?localeParam:route==='home'&&language==='en'?preferredLanguage():language
  if(oldHash||oldCase||manual||lang!==language){
    const target=oldCase&&(!oldHash||oldHash==='work')?oldCase:oldHash||route
    return redirect(target,lang,oldHash?legacyAnchor(url.hash):url.hash)
  }
  return false
}

function enhance(){
  const doc=document.documentElement
  if(doc.classList.contains('has-drafted'))root.querySelector('.sheet')?.classList.add('sheet-enter')
  if(route==='home')bindArchitecture(root)
  if(route==='contact')bindInquiry(root)

  const menu=root.querySelector('.language-menu')
  for(const link of root.querySelectorAll('[data-set-lang]')){
    const target=new URL(link.href)
    target.search=url.search
    target.searchParams.delete('lang')
    target.searchParams.delete('project')
    target.hash=url.hash
    link.href=target.href
    link.addEventListener('click',()=>save(languageKey,link.dataset.setLang))
  }
  document.addEventListener('click',event=>{if(menu?.open&&!menu.contains(event.target))menu.open=false})
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu?.open){menu.open=false;menu.querySelector('summary').focus()}})

  const theme=root.querySelector('[data-theme-button]')
  const system=matchMedia('(prefers-color-scheme: dark)')
  const isDark=()=>doc.dataset.theme==='dark'||(!doc.dataset.theme&&system.matches)
  const paint=()=>theme?.setAttribute('aria-pressed',String(isDark()))
  if(theme){
    theme.hidden=false
    paint()
    theme.addEventListener('click',()=>{
      doc.dataset.theme=isDark()?'light':'dark'
      save(themeKey,doc.dataset.theme)
      paint()
    })
    system.addEventListener('change',paint)
  }

  window.setTimeout(()=>doc.classList.add('has-drafted'),1450)
  try{sessionStorage.setItem('naqsh-edition-seen','1')}catch{ /* Optional motion preference for this visit. */ }
  measurePage(root)
}
if(!routeRequest())enhance()
window.addEventListener('hashchange',()=>{
  const target=legacyRoute(location.hash)
  if(target)redirect(target,language,legacyAnchor(location.hash))
})
