import { architecture } from './architecture.js'
import { brandMark, frame, mountains, symbolIcon } from './drafting.js'
import { detailSheet } from './details.js'
import { copy } from './content.js'

const words = {
  en: {
    studio: 'Digital studio', home: 'Naqsh Digital Studio home', nav: ['Work', 'Services', 'About', 'Contact'],
    discipline: 'Digital product engineering', title: ['Design', 'Build', 'Ship'],
    description: 'A technology studio crafting purposeful software, AI systems, and digital platforms.',
    projects: 'Projects', capabilities: 'Our capabilities', architecture: 'Product architecture',
    productNames: ['Futsal V16', 'Darmalton', 'Tick Jot'],
    productTypes: ['Venue Booking Platform', 'Online Pharmacy Platform', 'Trading Journal & Analytics'],
    capabilityNames: [['Product', 'Development'], ['AI &', 'Machine Learning'], ['UI / UX', 'Design'], ['Cloud &', 'Infrastructure'], ['Data &', 'Insight']],
    name: 'Naqsh Digital Studio', site: 'Site', rev: 'Rev', sheet: 'Sheet', date: 'Date',
  },
  fa: {
    studio: 'استودیوی دیجیتال', home: 'صفحهٔ نخست استودیوی دیجیتال نقش', nav: ['نمونه‌کارها', 'خدمات', 'دربارهٔ ما', 'تماس'],
    discipline: 'مهندسی محصولات دیجیتال', title: ['طراحی', 'ساخت', 'عرضه'],
    description: 'یک استودیوی تکنالوژی برای ساخت نرم‌افزارهای کاربردی، سیستم‌های هوش مصنوعی و پلتفرم‌های دیجیتال.',
    projects: 'پروژه‌ها', capabilities: 'توانایی‌های ما', architecture: 'معماری محصول',
    productNames: ['فوتسال V16', 'درملتون', 'تیک‌جات'],
    productTypes: ['پلتفرم رزرو جمنازیوم', 'پلتفرم دواخانهٔ آنلاین', 'دفترچه و تحلیل معاملات'],
    capabilityNames: [['توسعهٔ', 'محصول'], ['هوش مصنوعی و', 'یادگیری ماشین'], ['طراحی رابط و', 'تجربهٔ کاربر'], ['خدمات ابری و', 'زیرساخت'], ['داده‌ها و', 'تحلیل']],
    name: 'استودیوی دیجیتال نقش', site: 'وب‌سایت', rev: 'نسخه', sheet: 'ورق', date: 'تاریخ',
  },
}
export const sections = ['work', 'services', 'about', 'contact']
const featured = ['futsal', 'darmalton', 'tickjot']
const capabilities = ['product', 'ai', 'design', 'cloud', 'data']
const arrow = '<svg class="index-arrow" viewBox="0 0 22 22" aria-hidden="true"><path d="M3 19 18 4 M6 4h12v12" fill="none" stroke="currentColor" stroke-width="1.25"/></svg>'
const cross = '<svg class="title-target" viewBox="0 0 54 54" aria-hidden="true"><g fill="none" stroke="currentColor"><circle cx="27" cy="27" r="15"/><path d="M1 27h52 M27 1v52"/></g></svg>'

function header(route, lang, w) {
  const fa = lang === 'fa'
  const routeGroup = route.split('/')[0]
  const links = sections.map((section, i) =>
    `<a href="#${section}"${routeGroup === section ? ' aria-current="page"' : ''}><span aria-hidden="true" dir="ltr">/0${i + 1}</span> ${w.nav[i]}</a>`,
  ).join('')
  return `<header class="sheet-header">
    <a class="home-link" href="#top" aria-label="${w.home}"><span class="mast-wordmark">${brandMark()}</span><span class="studio-label">${w.studio}</span></a>
    <nav class="drawing-nav" aria-label="${copy[lang].nav}">${links}</nav>
    <a class="language-link" href="${fa ? './' : '?lang=fa'}${route === 'home' ? '' : '#' + route}" hreflang="${fa ? 'en' : 'fa-AF'}" lang="${fa ? 'en' : 'fa-AF'}" aria-label="${fa ? 'EN · Switch to English' : 'تغییر زبان به دری'}">${fa ? 'EN' : 'دری'}</a>
  </header>`
}

function intro(w) {
  return `<section class="intro">
    <p class="discipline"><span aria-hidden="true">/</span> ${w.discipline}</p>
    <h1 class="draft-headline">${w.title.map((word, i) =>
      `<span class="draft-word"><svg class="word-rule" viewBox="0 0 100 2" preserveAspectRatio="none" aria-hidden="true"><path d="M0 1H100" pathLength="1"/></svg><span class="word-ink">${word}${i === 2 ? '<span class="full-stop">.</span>' : ''}</span></span>`,
    ).join('')}</h1>
    <p class="intro-description">${w.description}</p><span class="swatch" aria-hidden="true"></span>
  </section>`
}

function projectIndex(w) {
  return `<section class="projects-panel" aria-labelledby="projects-title">
    <svg class="index-frame" aria-hidden="true" viewBox="0 0 300 300" preserveAspectRatio="none"><path pathLength="1" d="M.75 .75 H279 L299.25 21 V299.25 H.75 Z"/></svg>
    <h2 id="projects-title">${w.projects}</h2>
    <div class="project-rows">${featured.map((id, i) => `<a class="project-link" href="#work/${id}">
      <span class="project-icon">${symbolIcon(id)}</span>
      <span class="project-name"><strong>${w.productNames[i]}</strong><small>${w.productTypes[i]}</small></span>${arrow}
    </a>`).join('')}</div>
  </section>`
}

function capabilityStrip(w) {
  return `<section class="capabilities" aria-labelledby="capabilities-title">
    <svg class="cap-frame" aria-hidden="true" viewBox="0 0 1200 100" preserveAspectRatio="none"><path pathLength="1" d="M.7 1 H225 L246 22 H1199.3 V99 H.7 Z"/></svg>
    <h2 id="capabilities-title">${w.capabilities}</h2>
    <div class="capability-rows">${capabilities.map((key, i) => `<a href="#services/${key}" class="capability-link">
      ${symbolIcon(key)}<span>${w.capabilityNames[i][0]}<br>${w.capabilityNames[i][1]}</span></a>`).join('')}</div>
  </section>`
}

function titleBlock(route, w) {
  const current = sections.indexOf(route.split('/')[0]) + 2
  return `<div class="title-block">
    <span class="block-mark">${brandMark()}</span>
    <div class="block-data"><span class="block-name">${w.name}</span>
      <span>${w.site} <bdi>naqsh.dev</bdi></span><span>${w.rev} <bdi>A</bdi></span>
      <span>${w.date} <bdi>2026-12-02</bdi></span><span>${w.sheet} <bdi>0${current}/05</bdi></span>
    </div><span class="block-target">${cross}</span>
  </div>`
}

function secondaryFooter(lang) {
  const t = copy[lang]
  const edition = lang === 'fa' ? '?lang=fa' : ''
  return `<nav class="studio-resources" aria-label="${t.footerNav}">
    <a href="./blog/${edition}">${t.journal}</a><a href="./code-rush/">${t.game}</a><a href="./privacy.html${edition}">${t.privacy}</a><a href="./terms.html${edition}">${t.terms}</a>
  </nav>`
}

export function page(lang = 'en', route = 'home') {
  const w = words[lang]
  const home = route === 'home'
  const drawing = home ? `<div class="hero-drawing">${intro(w)}
    <section class="architecture-region" aria-label="${w.architecture}"><h2 class="mobile-drawing-label">${w.architecture}</h2>${architecture(lang)}</section>
    ${projectIndex(w)}</div>${capabilityStrip(w)}` : detailSheet(route, lang)
  return `<div class="sheet ${home ? 'home-sheet' : 'detail-page'}">
    ${frame()}<a class="skip-link" href="#main">${copy[lang].skip}</a>
    ${header(route, lang, w)}
    <main id="main" class="${home ? 'home-drawing' : 'detail-drawing'}" tabindex="-1">${drawing}</main>
    <footer class="sheet-footer">${home ? `<div class="landscape">${mountains()}</div>` : secondaryFooter(lang)}
      ${titleBlock(route, w)}</footer>
  </div>`
}
