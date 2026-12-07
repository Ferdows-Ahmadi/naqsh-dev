import { copy, galleryCopy, projectLinks } from './content.js'
import { psDetails } from './ps-content.js'

const order = ['futsal', 'darmalton', 'tickjot', 'zhandark', 'gold', 'journal', 'akhtari']

const labels = {
  ps: psDetails.labels,
  en: {
    title: 'Work & products', intro: 'Explore the software we have built, from booking tools and a pharmacy storefront to multilingual publishing.',
    filter: 'Filter work', all: 'All work', product: 'Studio products', client: 'Client work', portfolio: 'Interface studies',
    type: { product: 'Independent studio product', client: 'Client project', portfolio: 'Interface study' },
    names: { futsal: 'Futsal V16', tickjot: 'Tick Jot' },
    back: 'All work', role: 'Project type', users: 'Built for', status: 'Status', problem: 'The problem',
    approach: 'How it works', challenge: 'Engineering decisions', stack: 'Implementation', fig: 'Figure', gallery: 'Interface views',
    enlarge: 'Open full-size image', visit: 'Visit website', discuss: 'Discuss a similar project', next: 'Next project',
    study: 'Design study', tech: 'Technology', discipline: 'Discipline', structure: 'System structure',
  },
  fa: {
    title: 'نمونه‌کارها و محصولات', intro: 'نرم‌افزارهایی را که ساخته‌ایم ببینید؛ از رزرو جمنازیوم و فروشگاه دوا گرفته تا ابزارهای نشر به چند زبان.',
    filter: 'انتخاب نوع کار', all: 'همهٔ کارها', product: 'محصولات استودیو', client: 'کارهای سفارشی', portfolio: 'نمونه‌های طراحی',
    type: { product: 'محصول مستقل استودیو', client: 'پروژهٔ سفارشی', portfolio: 'نمونهٔ طراحی رابط کاربری' },
    names: { futsal: 'فوتسال V16', tickjot: 'تیک‌جات' },
    back: 'همهٔ نمونه‌کارها', role: 'نوع پروژه', users: 'استفاده‌کنندگان', status: 'وضعیت', problem: 'مسئله',
    approach: 'چگونه کار می‌کند', challenge: 'تصمیم‌های فنی', stack: 'پیاده‌سازی', fig: 'شکل', gallery: 'نماهای رابط کاربری',
    enlarge: 'دیدن تصویر در اندازهٔ اصلی', visit: 'دیدن وب‌سایت', discuss: 'گفتگو دربارهٔ پروژه‌ای مشابه', next: 'پروژهٔ بعدی',
    study: 'نمونهٔ طراحی', tech: 'تکنالوژی', discipline: 'رشته', structure: 'ساختار سیستم',
  },
}

const cases = {
  futsal: {
    figures: [
      ['futsal-times.webp', 960, 720, 'Booking times', 'ساعت‌های رزرو', 'Available times and the booking request on a public venue page.', 'ساعت‌های موجود و بخش درخواست رزرو در صفحهٔ عمومی جمنازیوم.'],
      ['futsal-venue.webp', 375, 1021, 'Mobile venue page', 'صفحهٔ جمنازیوم در موبایل', 'The same venue on mobile, from the court photograph to the date and time selection.', 'نمای جمنازیوم در موبایل، از عکس میدان تا انتخاب تاریخ و ساعت بازی.'],
    ],
    en: {
      users: 'Players and venue managers', status: 'Public booking website', technologies: 'Django, HTML templates, JavaScript',
      process: [['Choose a venue', 'Compare courts and open a venue to see its location and booking information.'], ['Request a time', 'Pick a date and time in the Dari interface and send a booking request.'], ['Confirm the booking', 'Venue staff review the request against their schedule before confirming a court.']],
      challenge: 'A time request and a confirmed booking are different events. The player can ask for a slot while reception retains control of the court assignment and price.',
      architecture: 'The public directory links each venue to a date-based availability view. The Django application connects the request with the venue’s booking records. Server-rendered pages and JavaScript support the public search and booking interface.',
    },
    fa: {
      users: 'بازیکنان و مدیران جمنازیوم', status: 'وب‌سایت عمومی رزرو فعال است', technologies: 'جنگو، قالب‌های HTML و جاوااسکریپت',
      process: [['انتخاب جمنازیوم', 'میدان‌ها را مقایسه کنید و در صفحهٔ هر جمنازیوم موقعیت و معلومات رزرو را ببینید.'], ['درخواست ساعت بازی', 'در رابط دری تاریخ و ساعت را انتخاب کنید و درخواست رزرو بفرستید.'], ['تأیید رزرو', 'مسئول پذیرش درخواست را با برنامهٔ جمنازیوم مقایسه می‌کند و سپس میدان را تعیین می‌کند.']],
      challenge: 'درخواست یک ساعت بازی با رزرو قطعی فرق دارد. بازیکن ساعت دلخواهش را پیشنهاد می‌کند و مسئول پذیرش میدان و نرخ نهایی را تعیین می‌کند.',
      architecture: 'از فهرست جمنازیوم‌ها می‌توان برنامهٔ هر میدان را بر اساس تاریخ دید. برنامهٔ جنگو درخواست بازیکن را با سوابق رزرو همان جمنازیوم پیوند می‌دهد. صفحه‌های جستجو و رزرو در سرور ساخته می‌شوند و از جاوااسکریپت نیز استفاده می‌کنند.',
    },
  },
  darmalton: {
    figures: [
      ['darmalton-pack.webp', 1180, 732, 'Medicine details', 'مشخصات دوا', 'The public product page shows the medicine name, strength, pack size and availability beside the packaging.', 'در صفحهٔ عمومی محصول، نام دوا، دوز، اندازهٔ بسته و وضعیت موجودی در کنار عکس بسته دیده می‌شود.'],
      ['darmalton-store.webp', 375, 865, 'Mobile search', 'جستجو در موبایل', 'Medicine search and filters in the mobile storefront. Both views use public catalogue information.', 'جستجو و محدودکردن نتایج در فروشگاه موبایل. هر دو تصویر از معلومات عمومی فروشگاه‌اند.'],
    ],
    en: {
      users: 'Pharmacy customers and pharmacists', status: 'Public storefront and Android download', technologies: 'Next.js, Django, PostgreSQL, Flutter',
      process: [['Find the right pack', 'Search the catalogue and compare the strength, pack size and price before ordering.'], ['Submit a prescription', 'Send a prescription for pharmacist review when the selected medicine requires it.'], ['Follow the order', 'Customers can track their order after checkout.']],
      challenge: 'One medicine name can refer to several strengths or pack sizes. Showing those differences before checkout helps customers choose the intended item and gives the pharmacy a precise order.',
      architecture: 'A Next.js storefront and Flutter mobile client use the same Django API. PostgreSQL stores the catalogue and order records, allowing both interfaces to present the same product information.',
    },
    fa: {
      users: 'مشتریان دواخانه و فارمسیستان', status: 'فروشگاه عمومی و نسخهٔ قابل دانلود اندروید', technologies: 'نکست‌جی‌اس، جنگو، PostgreSQL و فلاتر',
      process: [['یافتن بستهٔ مناسب', 'دوا را جستجو کنید و پیش از سفارش، دوز، اندازهٔ بسته و قیمت را مقایسه کنید.'], ['فرستادن نسخه', 'اگر دوای انتخاب‌شده به نسخه نیاز دارد، نسخهٔ داکتر را برای بررسی فارمسیست بفرستید.'], ['پیگیری سفارش', 'مشتری پس از تکمیل خرید می‌تواند وضعیت سفارش را پیگیری کند.']],
      challenge: 'یک نام دوا ممکن است چند دوز و اندازهٔ بسته داشته باشد. نمایش این تفاوت‌ها پیش از خرید، انتخاب بستهٔ درست را آسان می‌کند و مشخصات دقیق سفارش را به دواخانه می‌رساند.',
      architecture: 'فروشگاه نکست‌جی‌اس و اپلیکیشن موبایل فلاتر از یک رابط برنامه‌نویسی جنگو استفاده می‌کنند. فهرست محصولات و سوابق سفارش در PostgreSQL ذخیره می‌شود تا هر دو رابط معلومات یکسان نشان دهند.',
    },
  },
  tickjot: {
    figures: [
      ['tickjot-desktop.webp', 1050, 656, 'Desktop journal', 'دفترچه در کمپیوتر', 'The overview shows recent trades, cumulative profit and loss, and performance using sample trades.', 'صفحهٔ مرور، معاملات اخیر، سود و زیان انباشته و عملکرد را با داده‌های نمونه نشان می‌دهد.'],
      ['tickjot-mobile.webp', 270, 584, 'Mobile journal', 'دفترچه در موبایل', 'The mobile view reorders the same journal measures for a narrow screen.', 'در نمای موبایل، همان شاخص‌های دفترچه برای صفحهٔ باریک دوباره چیده شده‌اند.'],
    ],
    en: {
      users: 'Traders reviewing live and paper trades', status: 'Public product and installation guides', technologies: 'Next.js web interface, CSV import and account connectors',
      process: [['Bring in trades', 'The product supports MetaTrader sync on Windows, read-only Coinbase spot sync and TradingView paper-trade CSV imports.'], ['Review the entry', 'Keep trade records and journal notes together so the reasoning behind a position is available later.'], ['Read the overview', 'Review recent trades, open positions and cumulative profit and loss from the journal.']],
      challenge: 'Trades arrive from different sources. The overview gives readers a consistent way to inspect entries without losing the distinction between live positions and practice trades.',
      architecture: 'Trade imports and account connections feed the journal, which presents individual records alongside summary measures. The public web interface uses Next.js. The product site documents the supported connectors and each installation option.',
    },
    fa: {
      users: 'معامله‌گرانی که معاملات واقعی و تمرینی را بررسی می‌کنند', status: 'وب‌سایت محصول و راهنمای نصب در دسترس است', technologies: 'رابط وب نکست‌جی‌اس، ورود فایل CSV و اتصال حساب‌ها',
      process: [['واردکردن معاملات', 'همگام‌سازی متاتریدر در ویندوز، خواندن معاملات نقدی کوین‌بیس و ورود معاملات تمرینی تریدینگ‌ویو از فایل CSV پشتیبانی می‌شود.'], ['بررسی معامله', 'معامله و یادداشت مربوط به آن را کنار هم نگه دارید تا بعداً دلیل تصمیم را مرور کنید.'], ['مرور نتیجه‌ها', 'معاملات اخیر، موقعیت‌های باز و مجموع سود و زیان را در دفترچه بررسی کنید.']],
      challenge: 'سوابق معامله از منابع مختلف می‌آیند. نمای عمومی بررسی آن‌ها را یک‌دست می‌سازد و تفاوت میان معاملات واقعی و تمرینی را حفظ می‌کند.',
      architecture: 'سوابق از راه فایل یا اتصال حساب به دفترچه وارد می‌شوند. برنامه هر معامله را در کنار خلاصهٔ عملکرد نشان می‌دهد. رابط عمومی وب با نکست‌جی‌اس ساخته شده است. راهنمای محصول روش‌های اتصال و نصب را توضیح می‌دهد.',
    },
  },
  zhandark: {
    figures: [
      ['zhandark-front.webp', 1100, 760, 'Dari edition', 'نسخهٔ دری', 'The Dari front page with a right-to-left masthead and editorial hierarchy.', 'صفحهٔ نخست نسخهٔ دری با سرلوحه و ترتیب خبرها از راست به چپ.'],
      ['zhandark-english.webp', 1100, 760, 'English edition', 'نسخهٔ انگلیسی', 'English navigation and headlines in the left-to-right edition.', 'فهرست و عنوان‌های انگلیسی در نسخه‌ای که از چپ به راست خوانده می‌شود.'],
    ],
    en: {
      users: 'Readers and newsroom editors', status: 'Public multilingual publication', technologies: 'PHP, MySQL, HTML, CSS and JavaScript',
      process: [['Select an edition', 'Readers choose a language from the masthead. Each edition has its own public URL.'], ['Browse coverage', 'Section navigation, news lists and breaking headlines provide multiple ways into the reporting.'], ['Read a story', 'Article pages carry the language and reading direction of the chosen edition.']],
      challenge: 'A reader switching languages should still recognize the newspaper. The masthead, section hierarchy and typography accommodate both left-to-right and right-to-left reading.',
      architecture: 'The publication combines a PHP and MySQL content management system with language-specific public routes. The editorial model separates stories from their presentation on the homepage, in section lists and on article pages.',
    },
    fa: {
      users: 'خوانندگان و ویراستاران رسانه', status: 'رسانهٔ چندزبانه در دسترس عموم است', technologies: 'PHP، MySQL، HTML، CSS و جاوااسکریپت',
      process: [['انتخاب نسخه', 'خواننده زبان را از سرلوحه انتخاب می‌کند. هر نسخه نشانی عمومی خود را دارد.'], ['مرور خبرها', 'فهرست موضوعات، خبرهای تازه و عنوان‌های فوری، راه‌های گوناگون رسیدن به گزارش‌ها را فراهم می‌کنند.'], ['خواندن گزارش', 'صفحهٔ گزارش، زبان و جهت خواندن نسخهٔ انتخابی را حفظ می‌کند.']],
      challenge: 'کسی که زبان را عوض می‌کند باید همچنان روزنامه را بشناسد. سرلوحه، ترتیب موضوعات و قلم‌ها متناسب با خواندن از چپ به راست و راست به چپ تنظیم شده‌اند.',
      architecture: 'سیستم مدیریت محتوای رسانه با PHP و MySQL کار می‌کند و هر زبان مسیر عمومی جداگانه دارد. یک مطلب را می‌توان در صفحهٔ نخست، فهرست یک موضوع و صفحهٔ کامل گزارش نمایش داد.',
    },
  },
  gold: {
    figures: [
      ['gold-projects.webp', 1280, 800, 'Project directory', 'فهرست پروژه‌ها', 'The public projects page groups the organization’s programme information for visitors.', 'صفحهٔ عمومی پروژه‌ها معلومات برنامه‌های مؤسسه را برای بازدیدکنندگان گرد می‌آورد.'],
    ],
    en: {
      users: 'Programme partners and the public', status: 'Public organization website', technologies: 'PHP pages, HTML, CSS and jQuery',
      problem: 'People looking up the organization need to find its work, current opportunities and contact information without already knowing its programme names.',
      process: [['Find a programme', 'The project directory introduces education, health and training initiatives.'], ['Open the details', 'Each listing links to a dedicated project page.'], ['Contact the organization', 'Public navigation also leads to opportunities and contact information.']],
      challenge: 'Long programme titles and varied project subjects need a consistent hierarchy. The directory pairs short listings with a separate detail page for each initiative.',
      architecture: 'The public site uses PHP page routes for project listings and individual detail pages. Navigation links the directory with the organization’s other public information.',
    },
    fa: {
      users: 'همکاران برنامه‌ها و عموم مردم', status: 'وب‌سایت عمومی مؤسسه فعال است', technologies: 'صفحه‌های PHP، HTML، CSS و جی‌کوئری',
      problem: 'بازدیدکننده باید بتواند بدون دانستن نام دقیق برنامه‌ها، فعالیت‌ها، فرصت‌های موجود و معلومات تماس مؤسسه را پیدا کند.',
      process: [['یافتن یک برنامه', 'فهرست پروژه‌ها برنامه‌های معارف، صحت و آموزش حرفه‌ای را معرفی می‌کند.'], ['دیدن جزئیات', 'از هر مورد در فهرست می‌توان صفحهٔ اختصاصی همان پروژه را باز کرد.'], ['تماس با مؤسسه', 'فهرست عمومی به فرصت‌های موجود و معلومات تماس نیز راه دارد.']],
      challenge: 'عنوان‌های طولانی و موضوعات مختلف برنامه‌ها به ترتیب روشن نیاز دارند. معرفی کوتاه در فهرست می‌آید و توضیح کامل در صفحهٔ جداگانهٔ هر برنامه قرار دارد.',
      architecture: 'وب‌سایت برای فهرست پروژه‌ها و صفحهٔ جزئیات آن‌ها از مسیرهای PHP استفاده می‌کند. از فهرست عمومی می‌توان به معرفی مؤسسه، فرصت‌ها و راه‌های تماس رفت.',
    },
  },
}

const studies = {
  journal: {
    en: { users: 'Readers of Dari, Pashto and English news', focus: 'This editorial interface study explores how readers discover stories across Dari, Pashto and English editions. The project focuses on browsing and reading direction.' },
    fa: { users: 'خوانندگان خبر به دری، پشتو و انگلیسی', focus: 'این نمونهٔ طراحی بررسی می‌کند که خوانندگان چگونه در نسخه‌های دری، پشتو و انگلیسی گزارش پیدا می‌کنند. تمرکز پروژه بر مرور خبرها و جهت خواندن است.' },
  },
  akhtari: {
    en: { users: 'Parents looking for care information', focus: 'A mobile-first interface study for parents seeking information about childcare services. The design focuses on finding the relevant information on a phone.' },
    fa: { users: 'والدینی که معلومات خدمات مراقبتی را جستجو می‌کنند', focus: 'این نمونهٔ رابط موبایل برای والدینی طراحی شده است که در جستجوی معلومات دربارهٔ مراقبت از کودکان‌اند. تمرکز پروژه بر یافتن معلومات مناسب از طریق تلفن است.' },
  },
}

const systems = {
  futsal: { en: ['Venue page', 'Booking requests', 'Venue schedule'], fa: ['صفحهٔ جمنازیوم', 'درخواست‌های رزرو', 'برنامهٔ میدان'] },
  darmalton: { en: ['Web & mobile clients', 'Django API', 'PostgreSQL'], fa: ['وب و موبایل', 'رابط برنامه‌نویسی جنگو', 'PostgreSQL'] },
  tickjot: { en: ['Connections & CSV', 'Trade journal', 'Performance views'], fa: ['اتصال حساب و CSV', 'دفترچهٔ معاملات', 'نمای عملکرد'] },
  zhandark: { en: ['Editorial CMS', 'Language editions', 'Article pages'], fa: ['سیستم مدیریت محتوا', 'نسخه‌های زبانی', 'صفحه‌های گزارش'] },
}

const arrow = '<svg class="portfolio-arrow" aria-hidden="true" viewBox="0 0 20 20"><path d="M4 15 15 4M4 4h11v11"/></svg>'
const openFigure = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/></svg>'
const media = './studio/projects/'
const nameOf = (project, t) => t.names[project.id] || project.name
const digits = (n, lang) => String(n).padStart(2,'0').replace(/\d/g, d => lang !== 'en' ? '۰۱۲۳۴۵۶۷۸۹'[d] : d)
const technicalText = (text, lang) => lang !== 'en' ? text.replace(/[A-Za-z][A-Za-z.0-9]*/g, word => `<bdi dir="ltr">${word}</bdi>`) : text

function catalogue(lang, t) {
  const projects = copy[lang].projects
  const filters = ['all','product','client','portfolio'].map(key => `<label><input type="radio" name="portfolio-filter" value="${key}"${key === 'all' ? ' checked' : ''}><span>${t[key]}</span></label>`).join('')
  const rows = order.map((id, i) => {
    const p = projects.find(project => project.id === id), fig = cases[id]?.figures[0]
    const thumb = fig ? `<img src="${media}${fig[0]}" width="${fig[1]}" height="${fig[2]}" alt="" loading="lazy" decoding="async">` : ''
    return `<li class="portfolio-item${fig ? '' : ' study-item'}" data-scope="${p.type}"><span class="portfolio-item-ref" aria-hidden="true">${digits(i+1,lang)}</span>
      ${fig ? `<div class="portfolio-thumb">${thumb}</div>` : ''}<div class="portfolio-item-text"><span class="portfolio-type">${t.type[p.type]}</span>
      <h2><a href="#work/${id}"><bdi>${nameOf(p,t)}</bdi></a></h2><p>${p.desc}</p></div><span class="portfolio-row-arrow">${arrow}</span></li>`
  }).join('')
  return `<section class="dt portfolio-index"><header class="portfolio-heading"><h1>${t.title}</h1><p>${t.intro}</p></header>
    <fieldset class="portfolio-filter"><legend class="portfolio-sr">${t.filter}</legend>${filters}</fieldset><ol class="portfolio-rows">${rows}</ol></section>`
}

function visualRecord(id, lang, t) {
  const figures = cases[id].figures
  const localizedFigure = (fig, i) => lang === 'ps' ? psDetails.figures[id][i] : lang === 'fa' ? [fig[4], fig[6]] : [fig[3], fig[5]]
  const options = figures.length > 1 ? `<fieldset class="portfolio-view-select"><legend class="portfolio-sr">${t.gallery}</legend>${figures.map((fig,i)=>`<label><input type="radio" name="portfolio-view" value="${i}"${i === 0 ? ' checked' : ''}><span>${localizedFigure(fig, i)[0]}</span></label>`).join('')}</fieldset>` : ''
  return `<div class="portfolio-figures">${options}${figures.map((fig,i)=>{
    const [file,w,h] = fig, [title, desc] = localizedFigure(fig, i)
    return `<figure class="portfolio-figure view-${i}"><a href="${media}${file}" class="portfolio-screen" aria-label="${t.enlarge} · ${title}"><img src="${media}${file}" width="${w}" height="${h}" alt="${desc}" decoding="async"${i ? ' loading="lazy"' : ''}><span class="portfolio-enlarge">${openFigure}</span></a>
      <figcaption><span class="portfolio-figure-id">${t.fig} <bdi>${digits(i+1,lang)}</bdi></span><span>${desc}</span><bdi class="portfolio-size" dir="ltr">${w} × ${h}</bdi></figcaption></figure>`
  }).join('')}</div>`
}

function metadata(items) {
  return `<dl class="portfolio-facts">${items.map(([title,value])=>`<div><dt>${title}</dt><dd>${value}</dd></div>`).join('')}</dl>`
}

function projectSheet(p, lang, t) {
  const id = p.id, record = cases[id], data = lang === 'ps' ? psDetails.cases[id] || psDetails.studies[id] : record?.[lang] || studies[id][lang]
  const title = nameOf(p,t)
  const nextId = order[(order.indexOf(id)+1)%order.length], nextName = nameOf(copy[lang].projects.find(project=>project.id===nextId),t)
  const cta = `<a class="portfolio-contact" href="#contact">${t.discuss}${arrow}</a>`
  const facts = metadata([[t.role,t.type[p.type]], [t.users,data.users], [t.status, data.status || t.study]])
  const visit = projectLinks[id] ? `<a class="portfolio-visit" href="${projectLinks[id]}" data-event="product-demo">${t.visit}${arrow}</a>` : ''
  const header = `<a class="portfolio-back" href="#work">${t.back}</a><header class="portfolio-heading"><div><span class="portfolio-type">${p.field}</span><h1><bdi>${title}</bdi></h1></div><div class="portfolio-summary"><p>${p.desc}</p>${visit}</div></header>`
  const links = `<div class="portfolio-actions">${cta}</div>`
  const next = `<a class="portfolio-next" href="#work/${nextId}"><span>${t.next}</span><bdi>${nextName}</bdi>${arrow}</a>`
  if (!record) return `<article class="dt dt-case">${header}${facts}<div class="portfolio-study"><h2>${t.discipline}</h2><p>${data.focus}</p></div>${links}${next}</article>`
  const problem = data.problem || galleryCopy[lang].cases[id][0]
  const system = lang === 'ps' ? psDetails.systems[id] : systems[id]?.[lang]
  const diagram = system ? `<figure class="portfolio-system"><figcaption>${t.structure}</figcaption><ol>${system.map(node=>`<li><span>${technicalText(node,lang)}</span></li>`).join('')}</ol></figure>` : ''
  return `<article class="dt dt-case">${header}${facts}<div class="portfolio-document"><div class="portfolio-evidence">${visualRecord(id,lang,t)}</div>
    <div class="portfolio-story"><section><h2>${t.problem}</h2><p>${problem}</p></section><section><h2>${t.approach}</h2><ol class="portfolio-workflow">
    ${data.process.map(([step,body],i)=>`<li><span aria-hidden="true">${digits(i+1,lang)}</span><div><h3>${step}</h3><p>${technicalText(body,lang)}</p></div></li>`).join('')}</ol></section></div></div>
    <div class="portfolio-engineering"><section><h2>${t.challenge}</h2><p>${data.challenge}</p>${diagram}</section><section><h2>${t.stack}</h2><p>${technicalText(data.architecture,lang)}</p>
    <p class="portfolio-stack"><span>${t.tech}</span> ${technicalText(data.technologies,lang)}</p></section></div>${links}${next}</article>`
}

export function detailSheet(route, lang = 'en') {
  const t = labels[lang]
  const id = route.split('/')[1]
  const project = copy[lang].projects.find(item=>item.id===id)
  return project ? projectSheet(project,lang,t) : catalogue(lang,t)
}
