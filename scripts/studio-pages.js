import { page } from '../src/view.js'
import { contact } from '../src/content.js'
import { directory, rootPath, metadata, routes } from '../src/routes.js'

const domain='https://naqsh.dev/'
const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
import { languages, languageTag, direction } from '../src/locale.js'
import { publishingRoutes } from './publishing.js'

function homepageSchema() {
  return {
    '@type':['Organization','ProfessionalService'], '@id':domain+'#studio', name:'Naqsh Digital Studio',url:domain,
    logo:domain+'studio/icon.png',email:contact.email,telephone:'+93749290370',
    address:{'@type':'PostalAddress',addressLocality:'Kabul',addressCountry:'AF'},
    sameAs:[contact.instagram,contact.facebook],
  }
}

function head(route,lang) {
  const {title,description,canonical,name}=metadata(route,lang)
  const prefix=rootPath(route,lang), tag=languageTag(lang)
  const imageKey=['work/futsal','work/darmalton','work/tickjot'].includes(route)?route.split('/')[1]:'studio'
  const shareImage=domain+'studio/social/'+imageKey+'-'+(lang==='ps'?'en':lang)+'.jpg'
  const schema=[homepageSchema(),{'@type':'WebSite','@id':domain+'#website',name:'Naqsh Digital Studio',url:domain,inLanguage:languages.map(languageTag)},
    {'@type':route.startsWith('work/')?'Article':'WebPage','@id':canonical+'#page',url:canonical,name,description,inLanguage:tag,
      isPartOf:{'@id':domain+'#website'},publisher:{'@id':domain+'#studio'},image:shareImage,...(route.startsWith('work/')?{author:{'@id':domain+'#studio'}}:{})}]
  if(route.startsWith('services/'))schema.push({'@type':'Service',name,description,url:canonical,provider:{'@id':domain+'#studio'}})
  const alt=({fa:'استودیوی دیجیتال نقش',ps:'د نقش ډیجیټلي سټوډیو',en:'Naqsh Digital Studio'})[lang]+' — '+name
  return `<title>${escape(title)}</title>
    <meta name="description" content="${escape(description)}"><meta name="robots" content="index, follow, max-image-preview:large">
    <meta name="theme-color" content="#111a2a"><link rel="canonical" href="${canonical}">
    ${languages.map(l=>`<link rel="alternate" hreflang="${languageTag(l)}" href="${domain+directory(route,l)}">`).join('\n')}
    <link rel="alternate" hreflang="x-default" href="${domain+directory(route,'en')}">
    <meta property="og:site_name" content="Naqsh Digital Studio"><meta property="og:locale" content="${({fa:'fa_AF',ps:'ps_AF',en:'en_US'})[lang]}">
    <meta property="og:type" content="${route.startsWith('work/')?'article':'website'}"><meta property="og:url" content="${canonical}">
    <meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}">
    <meta property="og:image" content="${shareImage}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${escape(alt)}">
    <meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(title)}"><meta name="twitter:description" content="${escape(description)}"><meta name="twitter:image" content="${shareImage}">
    <link rel="icon" href="${prefix}studio/icon.png" type="image/png"><link rel="apple-touch-icon" href="${prefix}studio/icon.png">
    <link rel="stylesheet" href="${prefix}studio/system.css">
    <script>try{const v=localStorage.getItem('naqsh-theme');if(v==='light'||v==='dark')document.documentElement.dataset.theme=v}catch{}</script>
    <script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':schema}).replaceAll('<','\\u003c')}</script>`
}

export function renderDocument(template,route,lang) {
  const prefix=rootPath(route,lang)
  return template.replace('lang="en" dir="ltr"',`lang="${languageTag(lang)}" dir="${direction(lang)}"`)
    .replaceAll('"./assets/',`"${prefix}assets/`)
    .replace('<!--studio-head-->',()=>head(route,lang)).replace('<div id="root">',`<div id="root" data-route="${route}" data-language="${lang}" data-base="${prefix}">`)
    .replace('<!--studio-body-->',()=>page(lang,route))
}

export function pageAt(pathname) {
  const parts=pathname.split('/').filter(Boolean)
  const lang=['fa','ps'].includes(parts[0])?parts.shift():'en'
  if(parts.at(-1)==='index.html')parts.pop()
  const route=parts.join('/') || 'home'
  return routes.includes(route)?{route,lang}:null
}

export function sitemap() {
  const equivalents=[...routes.map(route=>Object.fromEntries(languages.map(lang=>[lang,directory(route,lang)]))),...publishingRoutes]
  const urls=equivalents.flatMap(paths=>languages.map(lang=>{
    const alternates=languages.map(l=>`<xhtml:link rel="alternate" hreflang="${languageTag(l)}" href="${domain+paths[l]}"/>`).join('')
    return `<url><loc>${domain+paths[lang]}</loc>${alternates}<xhtml:link rel="alternate" hreflang="x-default" href="${domain+paths.en}"/></url>`
  }))
  for(const path of ['code-rush/','zhandarkdaily/'])urls.push(`<url><loc>${domain+path}</loc></url>`)
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+urls.join('\n')+'\n</urlset>\n'
}
