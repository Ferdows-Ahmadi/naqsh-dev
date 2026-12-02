import { bindArchitecture } from './architecture.js'
import { bindInquiry } from './inquiry.js'
import { directory, legacyRoute, legacyAnchor, offerings } from './routes.js'
import { measurePage } from './measurement.js'

const root=document.getElementById('root')
const {route,language,base}=root.dataset
const url=new URL(location.href)
const siteBase=new URL(base,url)
const service=url.searchParams.get('service')
const localeParam=url.searchParams.get('lang')
const oldHash=legacyRoute(url.hash)
const oldProject=url.searchParams.get('project')
const oldCase=oldProject && legacyRoute('work/'+oldProject)

function redirectLegacy() {
  if(!oldHash&&!oldCase&&localeParam!=='fa'&&localeParam!=='en')return false
  const lang=['fa','en'].includes(localeParam)?localeParam:language
  const chosen=oldCase&&(!oldHash||oldHash==='work')?oldCase:oldHash||route
  const dest=new URL(directory(chosen,lang)||'./',siteBase)
  for(const [key,value] of url.searchParams)if(key!=='lang'&&key!=='project')dest.searchParams.append(key,value)
  dest.hash=oldHash?legacyAnchor(url.hash):url.hash
  if(dest.href===url.href)return false
  location.replace(dest.href)
  return true
}

function enhance() {
  const doc=document.documentElement
  if(doc.classList.contains('has-drafted'))root.querySelector('.sheet')?.classList.add('sheet-enter')
  if(route==='home')bindArchitecture(root)
  if(route==='contact')bindInquiry(root)
  if(route==='contact'&&offerings.includes(service)){
    const link=root.querySelector('[data-language-link]')
    const target=new URL(link.href)
    target.searchParams.set('service',service)
    link.href=target.href
  }
  window.setTimeout(()=>doc.classList.add('has-drafted'),1450)
  try{sessionStorage.setItem('naqsh-edition-seen','1')}catch{ /* Optional motion preference for this visit. */ }
  measurePage(root)
}
if(!redirectLegacy())enhance()
window.addEventListener('hashchange',()=>{
  const target=legacyRoute(location.hash)
  if(target){
    const dest=new URL(directory(target,language)||'./',siteBase)
    dest.hash=legacyAnchor(location.hash)
    location.replace(dest.href)
  }
})
