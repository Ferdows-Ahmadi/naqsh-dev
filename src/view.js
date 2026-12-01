import { copy, galleryCopy, contact, projectLinks } from './content.js'

const brand = (t) => `<a class="brand" href="#top" aria-label="Naqsh · ${t.studioName}"><img src="/studio/wordmark.png" width="560" height="167" alt="Naqsh"><span>${t.studioName}</span></a>`
const photo = (path, options='') => `<img loading="lazy" alt="" src="${path}" ${options}>`
export function projectArt(id) {
  if (id === 'futsal') return `<div class="project-art court" aria-hidden="true">${photo('/studio/court-900.webp','class="surface" width="900" height="600"')}${photo('/studio/projects/futsal-wordmark.webp','class="court-logo"')}</div>`
  if (id === 'darmalton') return `<div class="project-art pharmacy" aria-hidden="true"><b lang="fa-AF">درملتون</b>${photo('https://darmalton.com/_next/image?url=%2Fbranding%2Flanding-hero.png&amp;w=1080&amp;q=75','class="surface"')}</div>`
  if (id === 'tickjot') return `<div class="project-art trading" dir="ltr" aria-hidden="true"><b>TickJot</b>${photo('https://tickjot.com/product/tickjot-desktop.png','class="desktop-screen"')}${photo('https://tickjot.com/product/tickjot-mobile.png','class="phone-screen"')}</div>`
  return `<div class="project-art editorial" dir="ltr" aria-hidden="true"><div class="edition" lang="en"><div class="edition-title">Zhandark Daily</div><div class="edition-rule"><span>Women</span><span>Life</span><span>Freedom</span></div><div class="edition-columns">${photo('/studio/girls-classroom-2.webp')}<div class="edition-side">${photo('/studio/schoolgirl.webp')}<i></i><i></i><i></i></div></div></div></div>`
}
export function workCards(lang,filter='all') {
  const t=copy[lang],g=galleryCopy[lang]
  const projects=t.projects.filter(p=>filter==='all'||p.type===filter)
  const featured=projects.filter(p=>g.cases[p.id])
  const index=projects.filter(p=>!g.cases[p.id])
  const cards=featured.map(p=>`<article class="feature"><a href="${projectLinks[p.id]}" data-case="${p.id}" class="cover" aria-label="${g.notes} · ${p.name}">${projectArt(p.id)}<span class="cover-control" aria-hidden="true">+</span></a>
    <div class="feature-meta"><span>${t[p.type]}</span><span>${p.field}</span></div><div class="feature-heading"><h3><a href="${projectLinks[p.id]}" data-case="${p.id}">${p.name}</a></h3><a class="feature-visit" href="${projectLinks[p.id]}">${g.visit}</a></div><p>${p.desc}</p></article>`).join('')
  return `<div class="features">${cards}</div><div id="products" class="index">${index.length ? '<h3 class="index-title">'+g.archive+'</h3>' : ''}${index.map(p=>`<div class="index-row"><h4>${projectLinks[p.id] ? '<a href="'+projectLinks[p.id]+'">'+p.name+'</a>' : p.name}</h4><p>${p.desc}</p><span class="field-label">${p.field}</span></div>`).join('')}</div>`
}
export function caseView(id,lang) {
  const t=copy[lang],g=galleryCopy[lang],p=t.projects.find(p=>p.id===id)
  if (!p || !g.cases[id]) return ''
  return `<div class="case-sheet"><header><span>${g.notes}</span><button type="button" class="case-close" aria-label="${g.close}" autofocus>×</button></header>${projectArt(id)}<div class="case-copy"><p class="kicker">${p.field}</p><h2 id="case-title">${p.name}</h2>${g.cases[id].map((note,i)=>`<section><h3>${i ? g.design : g.brief}</h3><p>${note}</p></section>`).join('')}<a class="primary" href="${projectLinks[id]}">${g.visit}</a></div></div>`
}
export function page(lang) {
  const t=copy[lang],g=galleryCopy[lang],fa=lang==='fa'
  return `<div id="top"><a class="skip" href="#main">${t.skip}</a>
  <header class="header"><div class="wrap masthead">${brand(t)}
    <nav id="primary-nav" class="navigation" aria-label="${t.nav}"><a href="#work">${t.work}</a><a href="#services">${t.services}</a><a href="#about">${t.studio}</a><a href="#contact" class="mobile-contact">${t.start}</a></nav>
    <div class="header-actions"><a class="language" aria-label="${t.lang}" href="${fa?'/':'/?lang=fa'}"><span class="globe" aria-hidden="true">◎</span><span lang="${fa?'en':'fa-AF'}">${fa?'EN':'دری'}</span></a><a class="start" href="#contact">${t.start}</a><button class="menu-button" type="button" aria-label="${t.menu}" aria-controls="primary-nav" aria-expanded="false"><span></span><span></span></button></div>
  </div></header>
  <main id="main"><section class="hero"><div class="wrap hero-inner">
    <div class="hero-copy"><p class="location">${t.location}</p><h1><span>${t.hero[0]}</span><em>${t.hero[1]}</em></h1><p class="hero-intro">${t.intro}</p><div class="actions"><a class="primary" href="#work">${t.seeWork}</a><a class="textlink" href="#about">${t.meetStudio}</a></div></div>
    <figure class="imprint"><div class="imprint-object" role="img" aria-label="${g.mark}"><img src="/studio/edition/mark.png" alt="" fetchpriority="high" width="720" height="584"><canvas aria-hidden="true"></canvas></div>
    <figcaption><label for="imprint-angle"><span aria-hidden="true">⟲</span> ${g.turn}</label><input id="imprint-angle" type="range" dir="ltr" min="-36" max="42" value="0" step="1"></figcaption></figure></div></section>
    <section class="gallery-section" id="work"><div class="wrap section work"><div class="work-heading"><h2>${t.selected}</h2><div class="filters" role="group" aria-label="${t.filters}">${['all','client','product'].map(k=>`<button type="button" data-filter="${k}" aria-pressed="${k==='all'}">${t[k]}</button>`).join('')}</div></div><div class="gallery-results">${workCards(lang)}</div></div></section>
    <section id="services" class="service-section section"><div class="wrap split"><div><p class="kicker">${t.services}</p><h2>${t.expertise}</h2></div><div class="service-list">${t.servicesList.map(([title,body],i)=>`<details name="service" ${i===0?'open':''}><summary>${title}<span class="plus" aria-hidden="true">+</span></summary><p>${body}</p></details>`).join('')}</div></div></section>
    <section id="about" class="wrap section studio split"><div><p class="kicker">${t.about}</p><h2>${t.aboutTitle[0]}<br><em>${t.aboutTitle[1]}</em></h2></div><div class="studio-body"><p>${t.aboutP}</p><div id="process"><h3>${t.process}</h3><p>${t.processText}</p></div></div></section>
    <section id="contact" class="contact"><div class="wrap"><p class="kicker">${t.contact}</p><h2>${t.contactTitle}</h2><p>${t.contactText}</p><div class="actions"><a class="email" dir="ltr" href="mailto:${contact.email}">${contact.email}</a><a class="textlink" href="${contact.whatsapp}">${t.message}</a></div></div></section></main>
    <footer class="wrap footer"><div class="foot-main">${brand(t)}<nav aria-label="${t.footerNav}"><a href="/blog/">${t.journal}</a><a href="/code-rush/">${t.game}</a><a href="${contact.instagram}">Instagram</a><a href="${contact.facebook}">Facebook</a></nav></div><div class="foot-bottom"><small>© ${new Date().getFullYear()} Naqsh Digital Studio</small><div><a href="/privacy.html">${t.privacy}</a><a href="/terms.html">${t.terms}</a><a href="#top">${t.back}</a></div></div></footer><dialog class="case-dialog" aria-labelledby="case-title"></dialog></div>`
}
