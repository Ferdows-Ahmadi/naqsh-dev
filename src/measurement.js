// A configured receiver accepts only public route IDs and fixed event categories.
const endpoint=import.meta.env.PUBLIC_NAQSH_MEASUREMENT_URL
function sourceGroup() {
  if(!document.referrer)return 'direct'
  try{
    const host=new URL(document.referrer).hostname
    if(host===location.hostname)return 'internal'
    if(/(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com)$/.test(host))return 'search'
    if(/(^|\.)(linkedin\.com|facebook\.com|instagram\.com|t\.co)$/.test(host))return 'social'
  }catch{ /* Opaque referrers are grouped with other referrals. */ }
  return 'referral'
}

export function measurePage(root) {
  if(!endpoint||navigator.globalPrivacyControl||navigator.doNotTrack==='1')return
  let receiver
  try{receiver=new URL(endpoint)}catch{return}
  if(receiver.protocol!=='https:')return
  const {route,language}=root.dataset
  const record=(event,source)=>{
    const payload=JSON.stringify({event,route,language,...(source?{source}:{})})
    fetch(receiver,{method:'POST',body:payload,credentials:'omit',referrerPolicy:'no-referrer',keepalive:true}).catch(()=>{})
  }
  record('page_view',sourceGroup())
  root.addEventListener('click',event=>{
    const a=event.target.closest('a[href]')
    if(!a)return
    const target=new URL(a.href)
    if(a.matches('.iq-open')&&a.closest('.iq-review')?.querySelector('textarea')?.value.trim())record('inquiry_email_open')
    else if(target.protocol==='mailto:'||target.hostname==='wa.me')record('contact_channel_click')
    else if(target.origin===location.origin&&/\/contact\/$/.test(target.pathname))record('inquiry_click')
    else if(['portfolio','products'].includes(route)&&target.protocol==='https:'&&target.origin!==location.origin)record('product_visit')
  })
}
