import { contact, copy, galleryCopy, projectLinks } from './content.js'

const labels = {
  en: {
    work: 'Project index', services: 'Capabilities', about: 'Studio notes', contact: 'Contact the studio',
    indexIntro: 'Products, client commissions and interface studies from the studio.',
    servicesIntro: 'From the interface people see to the software and infrastructure behind it.',
    scope: 'Type of work', field: 'Discipline', product: 'Studio products', client: 'Client work', portfolio: 'Interface studies',
    all: 'All work', email: 'Email', social: 'Social', whatsapp: 'WhatsApp',
    contactLine: 'Tell us about the project, who will use it and where you could use a hand.',
    projectViews: 'Project views', fullImage: 'Open full-size image', filter: 'Filter projects', caseBack: 'Project index',
    projectName: { futsal: 'Futsal V16', tickjot: 'Tick Jot' },
    servicesList: [
      ['product', 'Product development', 'We map the task, prototype the interface and build the software. A venue calendar, a pharmacy checkout or a publishing tool each starts with the people who use it.'],
      ['ai', 'AI & machine learning', 'We work with teams to define what a model should do, how its output will be checked and where it fits into the product.'],
      ['design', 'UI / UX design', 'We design identities, interfaces and reading experiences. English and right-to-left layouts are developed together, down to navigation, typography and forms.'],
      ['cloud', 'Cloud & infrastructure', 'We plan the services that run a product and the path from a local build to deployment.'],
      ['data', 'Data & insight', 'We turn records into views people can use to make decisions, from reviewing trades in a journal to checking bookings on a calendar.'],
    ],
    process: [
      ['Understand the task', 'We start with the people doing the work and the problem they need to solve.'],
      ['Make a prototype', 'We share a working prototype so your team can try the flow and give feedback.'],
      ['Build, test & launch', 'We refine the design, test the software and bring it online with your team.'],
    ],
  },
  fa: {
    work: 'فهرست پروژه‌ها', services: 'توانایی‌های استودیو', about: 'دربارهٔ استودیو', contact: 'تماس با استودیو',
    indexIntro: 'محصولات استودیو، کارهای سفارشی و نمونه‌های طراحی رابط کاربری.',
    servicesIntro: 'از رابطی که کاربر می‌بیند تا نرم‌افزار و زیربنایی که محصول را به کار می‌اندازد.',
    scope: 'نوع کار', field: 'رشته', product: 'محصولات استودیو', client: 'کارهای سفارشی', portfolio: 'نمونه‌های طراحی',
    all: 'همهٔ کارها', email: 'ایمیل', social: 'شبکه‌های اجتماعی', whatsapp: 'واتس‌اپ',
    contactLine: 'از پروژهٔ خود، کسانی که آن را استفاده می‌کنند و بخشی که در آن به کمک نیاز دارید، برای ما بنویسید.',
    projectViews: 'نماهای پروژه', fullImage: 'دیدن تصویر در اندازهٔ اصلی', filter: 'انتخاب نوع پروژه', caseBack: 'فهرست پروژه‌ها',
    projectName: { futsal: 'فوتسال V16', tickjot: 'تیک‌جات' },
    servicesList: [
      ['product', 'توسعهٔ محصول', 'کار کاربر را بررسی می‌کنیم، نمونهٔ اولیه می‌سازیم و نرم‌افزار را توسعه می‌دهیم. برای ساخت تقویم جمنازیوم، بخش سفارش دوا یا ابزار نشر، نخست نیاز استفاده‌کنندگان را می‌شناسیم.'],
      ['ai', 'هوش مصنوعی و یادگیری ماشین', 'همراه تیم شما روشن می‌سازیم که مدل چه وظیفه‌ای دارد، چگونه نتیجهٔ آن بررسی می‌شود و در کدام بخش محصول به کار می‌رود.'],
      ['design', 'طراحی رابط و تجربهٔ کاربر', 'هویت بصری، رابط کاربری و تجربهٔ خواندن را طراحی می‌کنیم. از فهرست و قلم تا خانه‌های فورم، طرح‌های انگلیسی و راست‌به‌چپ را هم‌زمان می‌سازیم.'],
      ['cloud', 'خدمات ابری و زیربنا', 'خدماتی را که محصول برای کار کردن نیاز دارد مشخص می‌کنیم و راه‌اندازی آن را از محیط آزمایشی تا دسترسی کاربران برنامه‌ریزی می‌کنیم.'],
      ['data', 'داده و تحلیل', 'معلومات ثبت‌شده را برای تصمیم‌گیری قابل استفاده می‌سازیم؛ از مرور نتیجهٔ معاملات در دفترچه تا بررسی رزروها در تقویم جمنازیوم.'],
    ],
    process: [
      ['شناخت نیاز', 'کار را با شناخت استفاده‌کنندگان و مشکلی که می‌خواهند حل کنند آغاز می‌کنیم.'],
      ['ساخت نمونهٔ اولیه', 'نمونهٔ قابل آزمایش را با تیم شما شریک می‌سازیم تا آن را بررسی کنید و نظر بدهید.'],
      ['ساخت، آزمایش و راه‌اندازی', 'طرح را تکمیل می‌کنیم، نرم‌افزار را می‌آزماییم و همراه تیم شما به دسترس کاربران می‌گذاریم.'],
    ],
  },
}

const projectOrder = ['futsal', 'darmalton', 'tickjot', 'zhandark', 'gold', 'journal', 'akhtari']
const images = {
  futsal: [
    ['court-wide.webp', 'The court', 'میدان بازی', 1440, 960],
    ['futsal-venue.webp', 'Booking screen', 'صفحهٔ رزرو', 375, 1021],
  ],
  darmalton: [
    ['darmalton-bag.webp', 'Storefront artwork', 'طرح فروشگاه', 940, 470],
    ['darmalton-store.webp', 'Medicine catalogue', 'فهرست دواها', 375, 865],
  ],
  tickjot: [
    ['tickjot-desktop.webp', 'Desktop journal', 'دفترچه در کمپیوتر', 1050, 656],
    ['tickjot-mobile.webp', 'Mobile journal', 'دفترچه در موبایل', 270, 584],
  ],
  zhandark: [
    ['zhandark-front.webp', 'Dari edition', 'نسخهٔ دری', 1100, 760],
    ['zhandark-english.webp', 'English edition', 'نسخهٔ انگلیسی', 1100, 760],
  ],
}

const arrow = '<svg class="dt-arrow" aria-hidden="true" viewBox="0 0 20 20"><path d="M3 17 16 4M5 4h11v11"/></svg>'
const draftingRule = '<div class="dt-rule" aria-hidden="true"></div>'
const typeTitle = (label, title, intro = '') => `<header class="dt-heading"><p class="dt-tag"><bdi${label.startsWith('/') ? ' dir="ltr"' : ''}>${label}</bdi></p><h1>${title}</h1>${intro ? `<p class="dt-intro">${intro}</p>` : ''}</header>`
const projectName = (project, t) => t.projectName[project.id] || project.name

function indexSheet(lang, t) {
  const content = copy[lang]
  const filter = `<fieldset class="dt-filters"><legend class="dt-visually-hidden">${t.filter}</legend>${['all', 'product', 'client', 'portfolio'].map(key => `<label><input type="radio" name="scope" value="${key}"${key === 'all' ? ' checked' : ''}><span>${t[key]}</span></label>`).join('')}</fieldset>`
  const rows = projectOrder.map(id => {
    const project = content.projects.find(item => item.id === id)
    const thumb = images[id] ? `<img src="./studio/projects/tab-${id}.webp" width="132" height="94" alt="" decoding="async">` : '<span class="dt-register" aria-hidden="true"></span>'
    const heading = `<h2><a href="#work/${id}">${projectName(project, t)}${arrow}</a></h2>`
    return `<li class="dt-row" data-scope="${project.type}"><span class="dt-thumb">${thumb}</span><div class="dt-project-info">${heading}<p>${project.desc}</p></div><span class="dt-field">${project.field}</span></li>`
  }).join('')
  return `<div class="dt dt-index">${typeTitle('/01', t.work, t.indexIntro)}${draftingRule}
    <div class="dt-registry">${filter}<ul class="dt-rows">${rows}</ul></div></div>`
}

function gallery(id, lang, t) {
  const shots = images[id]
  const name = (shot) => shot[lang === 'fa' ? 2 : 1]
  return `<fieldset class="dt-gallery"><legend class="dt-tag">${t.projectViews}</legend><div class="dt-pictures">
    ${shots.map((shot, i) => `<figure class="dt-view dt-view-${i}"><a href="./studio/projects/${shot[0]}" aria-label="${t.fullImage} · ${name(shot)}"><img width="${shot[3]}" height="${shot[4]}" alt="${name(shot)}" src="./studio/projects/${shot[0]}" decoding="async"${i ? ' loading="lazy"' : ''}><span class="dt-enlarge" aria-hidden="true">${arrow}</span></a></figure>`).join('')}</div>
    <div class="dt-views">${shots.map((shot, i) => `<label><input type="radio" name="case-view" value="${i}"${i ? '' : ' checked'}><span>${name(shot)}</span></label>`).join('')}</div></fieldset>`
}

function caseSheet(id, lang, t) {
  const project = copy[lang].projects.find(item => item.id === id)
  const g = galleryCopy[lang]
  if (!project) return indexSheet(lang, t)
  const back = `<a class="dt-back" href="#work"><span dir="ltr" aria-hidden="true">/01</span>${t.caseBack}</a>`
  const link = projectLinks[id] ? `<a class="dt-action" href="${projectLinks[id]}">${g.visit}${arrow}</a>` : ''
  const brief = g.cases[id]
  if (!brief) return `<article class="dt dt-case">${back}<div class="dt-case-grid"><div>${typeTitle(g.notes, project.name, project.desc)}${draftingRule}${link}</div>
    <dl class="dt-record"><div><dt>${t.scope}</dt><dd>${t[project.type]}</dd></div><div><dt>${t.field}</dt><dd>${project.field}</dd></div></dl></div></article>`
  return `<article class="dt dt-case">${back}
    <div class="dt-case-grid"><div>${typeTitle(project.field, projectName(project, t))}${draftingRule}
    <div class="dt-notes">${brief.map((note, i) => `<section><h2 class="dt-tag">${i ? g.design : g.brief}</h2><p>${note}</p></section>`).join('')}</div>
    ${link}</div>${gallery(id, lang, t)}</div></article>`
}

function servicesSheet(selected, lang, t) {
  const current = t.servicesList.some(([id]) => id === selected) ? selected : 'product'
  const list = t.servicesList.map(([id, name, description], i) => `
    <details class="dt-service" name="capability"${id === current ? ' open' : ''}><summary><span class="dt-service-id" aria-hidden="true">0${i + 1}</span>
      <span>${name}</span><span class="dt-plus" aria-hidden="true"></span></summary><p>${description}</p></details>`).join('')
  return `<div class="dt dt-two"><div>${typeTitle('/02', t.services, t.servicesIntro)}${draftingRule}
    <a class="dt-action" href="#contact">${copy[lang].start}${arrow}</a></div><div class="dt-services">${list}</div></div>`
}

function aboutSheet(lang, t) {
  const content = copy[lang]
  return `<div class="dt dt-two"><div>${typeTitle('/03', content.aboutTitle.join('<br>'), content.aboutP)}${draftingRule}
    <a class="dt-action" href="#work">${t.work}${arrow}</a></div><section class="dt-process"><h2 class="dt-tag">${content.process}</h2>
    <ol>${t.process.map(([title, description]) => `<li><h3>${title}</h3><p>${description}</p></li>`).join('')}</ol></section></div>`
}

function contactSheet(lang, t) {
  const items = [
    [t.email, contact.email, `mailto:${contact.email}`, 'ltr'],
    [t.whatsapp, copy[lang].message, contact.whatsapp],
    [t.social, 'Instagram', contact.instagram, 'ltr'],
    [t.social, 'Facebook', contact.facebook, 'ltr'],
  ]
  return `<div class="dt dt-two"><div>${typeTitle('/04', copy[lang].contactTitle, t.contactLine)}${draftingRule}</div>
    <section class="dt-contact"><h2 class="dt-tag">${t.contact}</h2><dl>${items.map(([label, name, url, dir]) =>
      `<div><dt>${label}</dt><dd><a href="${url}"><bdi${dir ? ` dir="${dir}"` : ''}>${name}</bdi>${arrow}</a></dd></div>`).join('')}</dl></section></div>`
}

export function detailSheet(route, lang = 'en') {
  const t = labels[lang]
  const [sheet, item] = route.split('/')
  if (sheet === 'services') return servicesSheet(item, lang, t)
  if (sheet === 'about') return aboutSheet(lang, t)
  if (sheet === 'contact') return contactSheet(lang, t)
  return sheet === 'work' && item ? caseSheet(item, lang, t) : indexSheet(lang, t)
}
