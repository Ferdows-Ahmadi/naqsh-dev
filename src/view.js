import { copy, galleryCopy, contact, projectLinks } from './content.js'

import { showcase } from './showcase.js'

const brand = (t) => `<a class="brand" href="#top" aria-label="Naqsh · ${t.studioName}"><img src="/studio/wordmark.png" width="560" height="167" alt="Naqsh"><span>${t.studioName}</span></a>`
const evidence = {
  futsal: [
    ['futsal-venue.webp', 'venue', 'The court', 'جمنازیوم'],
    ['futsal-venue.webp', 'booking', 'Time & price', 'ساعت و قیمت'],
  ],
  zhandark: [
    ['zhandark-front.webp', 'wide', 'Dari edition', 'نسخهٔ دری'],
    ['zhandark-english.webp', 'wide', 'English edition', 'نسخهٔ انگلیسی'],
  ],
  darmalton: [
    ['darmalton-store.webp', 'store', 'Medicine search', 'جستجوی دوا'],
    ['darmalton-bag.webp', 'wide', 'Storefront artwork', 'تصویر فروشگاه'],
  ],
  tickjot: [
    ['tickjot-desktop.webp', 'wide', 'Desktop journal', 'دفترچهٔ کمپیوتر'],
    ['tickjot-mobile.webp', 'mobile', 'Mobile journal', 'دفترچهٔ موبایل'],
  ],
}

export function caseImage(id, index, lang) {
  const [file, style, en, fa] = evidence[id][index]
  return `<div class="evidence-window window-${style}"><img src="/studio/projects/${file}" alt="${lang === 'fa' ? fa : en}"></div>`
}

export function workCards(lang, filter = 'all') {
  const t = copy[lang], g = galleryCopy[lang]
  const rows = t.projects.filter(p => filter === 'all' || p.type === filter)
  return `<div id="products" class="directory">${rows.map(p => {
    const href = projectLinks[p.id]
    const title = href ? `<a href="${href}" ${g.cases[p.id] ? `data-case="${p.id}"` : ''}>${p.name}</a>` : p.name
    const icon = g.cases[p.id] ? `<img src="/studio/projects/tab-${p.id}.webp" loading="lazy" width="66" height="47" alt="">` : ''
    return `<article class="directory-row"><div class="directory-title">${icon}<h3>${title}</h3></div><p>${p.desc}</p><span class="directory-field">${p.field}</span></article>`
  }).join('')}</div>`
}
export function caseView(id,lang) {
  const t=copy[lang],g=galleryCopy[lang],p=t.projects.find(p=>p.id===id)
  if (!p || !g.cases[id]) return ''
  const label = lang === 'fa' ? 'نماهای پروژه' : 'Project views'
  return `<div class="case-sheet" data-case-id="${id}"><header><span>${g.notes}</span><button type="button" class="case-close" aria-label="${g.close}" autofocus>×</button></header>
    <div class="case-spread"><div class="case-copy"><p class="kicker">${p.field}</p><h2 id="case-title">${p.name}</h2>
      ${g.cases[id].map((note,i)=>`<section><h3>${i ? g.design : g.brief}</h3><p>${note}</p></section>`).join('')}
      <a class="primary" href="${projectLinks[id]}">${g.visit}</a></div>
    <div class="case-gallery evidence-${id}"><div class="case-frame">${caseImage(id, 0, lang)}</div>
      <div class="case-views" role="group" aria-label="${label}">${evidence[id].map((entry, i) => `<button type="button" data-view="${i}" aria-pressed="${i === 0}">${entry[lang === 'fa' ? 3 : 2]}</button>`).join('')}</div>
    </div></div></div>`

}
export function page(lang) {
  const t=copy[lang],fa=lang==='fa'
  return `<div id="top"><a class="skip" href="#main">${t.skip}</a>
  <header class="header"><div class="wrap masthead">${brand(t)}<span class="mast-location">${fa ? 'کابل، افغانستان' : 'Kabul, Afghanistan'}</span>
    <nav id="primary-nav" class="navigation" aria-label="${t.nav}"><a href="#work">${t.work}</a><a href="#services">${t.services}</a><a href="#about">${t.studio}</a><a href="#contact" class="mobile-contact">${t.start}</a></nav>
    <div class="header-actions"><a class="language" aria-label="${t.lang}" href="${fa?'/':'/?lang=fa'}"><span class="globe" aria-hidden="true">◎</span><span lang="${fa?'en':'fa-AF'}">${fa?'EN':'دری'}</span></a><a class="start" href="#contact">${t.start}</a><button class="menu-button" type="button" aria-label="${t.menu}" aria-controls="primary-nav" aria-expanded="false"><span></span><span></span></button></div>
  </div></header>
  <main id="main">${showcase(lang)}
    <section class="gallery-section" id="archive"><div class="wrap section work"><div class="work-heading"><h2>${t.selected}</h2><div class="filters" role="group" aria-label="${t.filters}">${['all','client','product'].map(k=>`<button type="button" data-filter="${k}" aria-pressed="${k==='all'}">${t[k]}</button>`).join('')}</div></div><div class="gallery-results">${workCards(lang)}</div></div></section>
    <section id="services" class="service-section section"><div class="wrap split"><div><p class="kicker">${t.services}</p><h2>${t.expertise}</h2></div><div class="service-list">${t.servicesList.map(([title,body],i)=>`<details name="service" ${i===0?'open':''}><summary>${title}<span class="plus" aria-hidden="true">+</span></summary><p>${body}</p></details>`).join('')}</div></div></section>
    <section id="about" class="wrap section studio split"><div><p class="kicker">${t.about}</p><h2>${t.aboutTitle[0]}<br><em>${t.aboutTitle[1]}</em></h2></div><div class="studio-body"><p>${t.aboutP}</p><div id="process"><h3>${t.process}</h3><p>${t.processText}</p></div></div></section>
    <section id="contact" class="contact"><div class="wrap"><p class="kicker">${t.contact}</p><h2>${t.contactTitle}</h2><p>${t.contactText}</p><div class="actions"><a class="email" dir="ltr" href="mailto:${contact.email}">${contact.email}</a><a class="textlink" href="${contact.whatsapp}">${t.message}</a></div></div></section></main>
    <footer class="wrap footer"><div class="foot-main">${brand(t)}<nav aria-label="${t.footerNav}"><a href="/blog/">${t.journal}</a><a href="/code-rush/">${t.game}</a><a href="${contact.instagram}">Instagram</a><a href="${contact.facebook}">Facebook</a></nav></div><div class="foot-bottom"><small>© ${new Date().getFullYear()} Naqsh Digital Studio</small><div><a href="/privacy.html">${t.privacy}</a><a href="/terms.html">${t.terms}</a><a href="#top">${t.back}</a></div></div></footer><dialog class="case-dialog" aria-labelledby="case-title"></dialog></div>`
}
