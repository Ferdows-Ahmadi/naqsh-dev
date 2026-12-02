import { copy, projectLinks } from './content.js'

const media = '/studio/projects/'
export const projects = ['futsal', 'zhandark', 'darmalton', 'tickjot']
const words = {
  en: {
    select: 'Featured projects', notes: 'Inside the project', live: 'Open website',
    futsal: ['From court', 'to calendar.', 'A Dari booking platform for Kabul. Find a court, pick a time and see the cost of your game.', 'Afghanistan Futsal Stadium, venue and booking screen'],
    zhandark: ['One newsroom.', 'Five languages.', 'Zhandark Daily publishes across languages. Its masthead stays familiar as the page changes reading direction.', 'The Dari front page of Zhandark Daily'],
    darmalton: ['A pharmacy', 'within reach.', 'Darmalton brings medicine search, prescription review and order tracking into one storefront.', 'The public Dari medicine catalogue and pharmacy packaging'],
    tickjot: ['After', 'the trade.', 'TickJot puts the chart next to the journal, so traders can revisit the decision behind a position.', 'TickJot’s desktop journal and mobile trade review'],
  },
  fa: {
    select: 'پروژه‌های برگزیده', notes: 'جزئیات پروژه', live: 'دیدن وب‌سایت',
    futsal: ['میدان از شما،', 'وقت از فوتسال.', 'در کابل میدان فوتسال پیدا کنید، ساعت دلخواه‌تان را برگزینید و پیش از فرستادن درخواست، هزینهٔ بازی را ببینید.', 'صفحهٔ استادیوم فوتسال افغانستان و انتخاب ساعت بازی'],
    zhandark: ['یک تحریریه،', 'پنج زبان.', 'روزنامهٔ ژاندارک به پنج زبان نشر می‌شود. جهت خواندن با زبان تغییر می‌کند و سرلوحهٔ آشنای روزنامه در جای خود می‌ماند.', 'صفحهٔ نخست روزنامهٔ ژاندارک به زبان دری'],
    darmalton: ['دواخانه‌ای', 'در دسترس شما.', 'در درملتون دوا را جستجو کنید، نسخه را برای بررسی بفرستید و سفارش‌تان را پیگیری کنید.', 'فهرست دواها به زبان دری و بسته‌بندی درملتون'],
    tickjot: ['پس از', 'هر معامله.', 'در تیک‌جات، نمودار و دفترچهٔ معاملات کنار هم اند تا معامله‌گر بتواند به دلیل هر تصمیم برگردد.', 'دفترچهٔ معاملات تیک‌جات در کمپیوتر و موبایل'],
  },
}

function screen(file, classes, priority = false) {
  return `<img class="${classes}" src="${media}${file}" alt="" decoding="async"${priority ? ' fetchpriority="high"' : ''}>`
}
function phone(file, extra = '') {
  return `<div class="device ${extra}">${screen(file, 'device-image')}</div>`
}
function sceneArt(id) {
  if (id === 'futsal') return `<picture class="court-photo"><source media="(max-width:680px)" srcset="/studio/court-900.webp">${screen('court-wide.webp', 'backdrop-image', true)}</picture>${phone('futsal-venue.webp')}`
  if (id === 'zhandark') return `<div class="newspaper">${screen('zhandark-front.webp', 'front-page')}</div>`
  if (id === 'darmalton') return `${screen('darmalton-bag.webp', 'pharmacy-photo')}${phone('darmalton-store.webp')}`
  return `<div class="terminal">${screen('tickjot-desktop.webp', 'terminal-image')}</div>${phone('tickjot-mobile.webp')}`
}

export function scene(id, lang) {
  const t = copy[lang], w = words[lang], [first, last, intro, alt] = w[id]
  const project = t.projects.find(p => p.id === id)
  return `<article class="scene scene-${id}" aria-label="${project.name}">
    <div class="scene-art" role="img" aria-label="${alt}">${sceneArt(id)}</div>
    <div class="scene-inner wrap"><div class="scene-copy">
      <p class="scene-credit"><strong>${project.name}</strong><span>${project.field}</span></p>
      <h1><span>${first}</span><em>${last}</em></h1><p class="scene-intro">${intro}</p>
      <div class="scene-actions"><a class="case-button" href="${projectLinks[id]}" data-case="${id}">${w.notes}</a><a class="scene-live" href="${projectLinks[id]}">${w.live}</a></div>
    </div></div></article>`
}
export function showcase(lang) {
  const t = copy[lang], w = words[lang]
  return `<section id="work" class="showcase" aria-label="${w.select}">
    <div id="project-stage" tabindex="-1">${scene(projects[0], lang)}</div>
    <nav class="project-selector" aria-label="${w.select}"><div class="selector-inner wrap">${projects.map((id, i) => {
      const p = t.projects.find(project => project.id === id)
      const href = '?'+(lang === 'fa' ? 'lang=fa&amp;' : '')+'project='+id+'#work'
      return `<a href="${href}" data-project="${id}" ${i === 0 ? 'aria-current="true"' : ''}><img src="${media}tab-${id}.webp" width="104" height="72" alt=""><span><b>${p.name}</b><small>${p.field}</small></span></a>`
    }).join('')}</div></nav></section>`
}
