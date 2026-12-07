import { architecture } from './architecture.js'
import { brandMark, mountains } from './drafting.js'
import { detailSheet } from './details.js'
import { practiceSheet } from './practice.js'
import { inquirySheet } from './inquiry.js'
import { contact, copy } from './content.js'
import { directory, localizeLinks } from './routes.js'
import { languages, languageTag } from './locale.js'
import { editorial, labPage, labStrip } from './editorial.js'

const text = {
  ps: {
    studio:'ډیجیټلي سټوډیو',home:'د نقش ډیجیټلي سټوډیو لومړۍ پاڼه',nav:['پروژې','خدمتونه','زموږ په اړه','اړیکه'],
    discuss:'د پروژې په اړه خبرې وکړئ',explore:'زموږ کارونه وګورئ',signature:'ډیزاین. جوړونه. خپرول.',
    work:'غوره شوي کارونه',fullIndex:'ټولې اووه پروژې',indexLabel:'د محصولاتو نوملړ',caseLabel:'د پروژې تفصیل',
    products:[
      ['فوټسال V16','د ورزشي میدان د بکینګ وېب‌پاڼه','میدان او وخت وټاکئ او بکینګ په دري ژبه اداره کړئ.','د فوټسال د میدان معلومات او خالي وختونه'],
      ['درملتون','انلاین درملتون','درمل ولټوئ، نسخه ولېږئ او خپل فرمایش وڅارئ.','د درملو دوز، بسته او موجودي په عامه وېب‌پاڼه کې'],
      ['ټیک جاټ','د راکړو ورکړو کتابچه','خپلې معاملې ولیکئ او وروسته یې لاملونه وڅېړئ.','د معاملاتو لړ او ګرافونه په ټیک جاټ کې'],
    ],
    offers:'څه جوړول غواړئ؟',allOffers:'ټول خدمتونه',
    services:[
      ['د محصول لومړۍ نسخه','اصلي اړتیا وپېژنئ، کاري لړۍ وازمویئ او لومړۍ نسخه کاروونکو ته ورسوئ.'],
      ['لاسي چارې اتومات کړئ','خلک، تاییدونه او د ورځنیو چارو معلومات په یوه سیستم کې سره وصل کړئ.'],
      ['د مصنوعي ځیرکتیا مفکوره وازمویئ','د یوې ځانګړې دندې لپاره نمونه جوړه کړئ او پایله په ټاکلي معیار وسنجوئ.'],
      ['د وېب او موبایل لپاره جوړول','د کارن‌مخ له ډیزاین نه تر ازمویل شوې او د ساتنې وړ نسخې پورې.'],
      ['تخنیکي ټیم پیاوړی کړئ','د سیستمونو نښلولو، نوې ځانګړنې او یا د پروژې سپارلو لپاره تخنیکي شریک ومومئ.'],
    ],
    teams:'د ګډ کار لارې',paths:[['د نويو کاروبارونو لپاره','له مفکورې تر لومړۍ نسخې پورې.'],['د اژانسونو لپاره','د مشتریانو په پروژه کې تخنیکي ملاتړ تر لاسه کړئ.'],['د ادارو لپاره','د خپراوي او اداري چارو اسانه وسایل جوړ کړئ.']],
    footer:'خپلواکه سټوډیو په کابل، افغانستان کې',footerNav:'د سټوډیو تړوني',sheet:'پاڼه',overview:'عمومي کتنه',
  },

  en: {
    studio:'Digital studio', home:'Naqsh Digital Studio home', nav:['Work','Services','About','Contact'], language:'تغییر زبان به دری',
    discipline:'Independent product engineering studio', headline:['You bring the problem.','We engineer the solution'],
    lead:'We design and build custom software, intelligent systems and digital products for startups and organizations.',
    discuss:'Discuss your project', explore:'Explore our work', signature:'Design. Build. Ship.',
    work:'Selected work', fullIndex:'All seven projects', indexLabel:'Product index', caseLabel:'Read case study',
    products:[
      ['Futsal V16','Venue booking platform','Find a court, choose a time and manage the booking in Dari.','The Futsal venue page with court information and available time slots'],
      ['Darmalton','Online pharmacy','Search for medicines, submit a prescription and track an order.','A medicine’s strength, pack size and availability on Darmalton’s public product page'],
      ['Tick Jot','Trading journal','Record trades and revisit the decisions behind them.','The Tick Jot desktop journal with trade history and performance charts'],
    ],
    offers:'What do you need to build?', allOffers:'See all services',
    services:[
      ['Launch a first product','Define the smallest useful release, test the workflow and get it into users’ hands.'],
      ['Replace a manual workflow','Connect the people, approvals and records behind a recurring business task.'],
      ['Test an AI idea','Prototype one task and measure its output against an agreed benchmark.'],
      ['Build for web and mobile','Carry a product from interface design to a tested, maintainable release.'],
      ['Extend your engineering team','Bring in a technical partner for an integration, a product feature or a handover.'],
    ],
    teams:'Ways to work together', paths:[['For startup founders','Go from a product idea to a first release.'],['For agency partners','Add engineering capacity to a client project.'],['For organizations','Build accessible publishing and operational tools.']],
    footer:'Independent studio in Kabul, Afghanistan', footerNav:'Studio resources', sheet:'Sheet', overview:'Overview', ext:'Project inquiry',
  },
  fa: {
    studio:'استودیوی دیجیتال',home:'صفحهٔ نخست استودیوی دیجیتال نقش',nav:['نمونه‌کارها','خدمات','دربارهٔ ما','تماس'],language:'English',
    discipline:'استودیوی مستقل مهندسی محصولات دیجیتال',headline:['شما مسئله را مطرح کنید.','ما راه‌حل را می‌سازیم'],
    lead:'برای کسب‌وکارهای نوپا و سازمان‌ها نرم‌افزارهای سفارشی، سیستم‌های هوشمند و محصولات دیجیتال طراحی می‌کنیم و می‌سازیم.',
    discuss:'دربارهٔ پروژه گفتگو کنیم',explore:'دیدن نمونه‌کارها',signature:'طراحی. ساخت. عرضه.',
    work:'نمونه‌کارهای برگزیده',fullIndex:'هر هفت پروژه',indexLabel:'فهرست محصولات',caseLabel:'بررسی پروژه',
    products:[
      ['فوتسال V16','پلتفرم رزرو جمنازیوم','میدان را پیدا کنید، ساعت بازی را برگزینید و رزرو را به زبان دری مدیریت کنید.','صفحهٔ جمنازیوم فوتسال با معلومات میدان و ساعت‌های خالی'],
      ['درملتون','دواخانهٔ آنلاین','دوا را جستجو کنید، نسخهٔ داکتر را بفرستید و سفارش را پیگیری کنید.','دوز دوا، اندازهٔ بسته و موجودی آن در صفحهٔ عمومی محصول درملتون'],
      ['تیک‌جات','دفترچهٔ معاملات','معامله‌ها و دلیل تصمیم‌های خود را ثبت و بعداً مرور کنید.','دفترچهٔ تیک‌جات در کمپیوتر با فهرست معاملات و نمودارها'],
    ],
    offers:'چه چیزی می‌خواهید بسازید؟',allOffers:'همهٔ خدمات',
    services:[
      ['نسخهٔ نخست محصول','نیاز اصلی را مشخص کنید، روند کار را بیازمایید و نسخهٔ نخست را به دست کاربران برسانید.'],
      ['نرم‌افزار برای کارهای روزمره','کارمندان، تأیید درخواست‌ها و معلومات یک روند کاری را در یک سیستم گرد آورید.'],
      ['آزمایش یک مفکورهٔ هوش مصنوعی','برای یک وظیفهٔ مشخص نمونه بسازید و نتیجه را با معیار مورد توافق بسنجید.'],
      ['محصول برای وب و موبایل','از طراحی رابط تا ساخت و آزمایش نسخه‌ای پیش بروید که نگهداری آن برای تیم‌تان آسان باشد.'],
      ['همکاری با تیم مهندسی شما','برای اتصال دو سیستم، ساخت یک قابلیت یا تحویل پروژه با شریک تخنیکی کار کنید.'],
    ],
    teams:'شیوه‌های همکاری',paths:[['برای تیم‌های نوپا','از مفکوره تا نسخهٔ نخست محصول پیش بروید.'],['برای آژانس‌ها','برای پروژهٔ مشتری با یک تیم مهندسی همکاری کنید.'],['برای نهادها و مؤسسات','برای نشر محتوا و مدیریت کارها ابزار قابل دسترس بسازید.']],
    footer:'استودیوی مستقل در کابل، افغانستان',footerNav:'پیوندهای استودیو',sheet:'ورق',overview:'نمای کلی',ext:'درخواست پروژه',
  },
}
const nav = ['work','services','about','contact']
const projects = ['futsal','darmalton','tickjot']
const pictures = ['futsal-venue','darmalton-pack','tickjot-desktop']
const serviceIds = ['mvp-development','business-software','ai-automation','web-mobile','engineering-partnerships']
const audienceIds = ['startups','agency-partners','organizations']
const arrow = '<svg class="link-arrow" aria-hidden="true" viewBox="0 0 20 20"><path d="M3 10h13m-5-5 5 5-5 5"/></svg>'
const diagonal = '<svg class="diag-arrow" aria-hidden="true" viewBox="0 0 20 20"><path d="M4 16 15 5M5 5h10v10"/></svg>'

const languageNames={en:'English',fa:'دری',ps:'پښتو'}
function header(route,lang,w) {
  const group=route.split('/')[0]
  const t=editorial[lang]
  const navLabels=[...w.nav,t.navAI]
  return `<header class="masthead"><div class="wrap mast-inner">
    <a href="#top" class="home-link" aria-label="${w.home}">${brandMark()}</a>
    <nav aria-label="${copy[lang].nav}" class="main-nav">${[...nav,'ai-studio'].map((id,i)=>`<a href="#${id}"${group===id?' aria-current="page"':''}>${navLabels[i]}</a>`).join('')}</nav>
    <div class="utility">
      <details class="language-menu"><summary aria-label="${t.language}: ${languageNames[lang]}"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"/><path d="M3 12h18m-9-9a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/></svg><span lang="${languageTag(lang)}">${languageNames[lang]}</span></summary>
        <ul>${languages.map(l=>`<li><a data-set-lang="${l}" data-language-link href="./${directory(route,l)}" lang="${languageTag(l)}" hreflang="${languageTag(l)}"${l===lang?' aria-current="page"':''}>${languageNames[l]}</a></li>`).join('')}</ul>
      </details>
      <button class="theme-switch" type="button" data-theme-button hidden aria-label="${t.theme}" aria-pressed="false"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor"/></svg></button>
    </div>
  </div></header>`
}

function productFigures(w,lang) {
  const t=editorial[lang]
  return `<section class="work-sample wrap" aria-labelledby="work-sample-title">
    <div class="section-head"><div><p class="eyeline">${w.work}</p><h2 id="work-sample-title">${t.built}</h2></div><a class="text-link" href="#work">${t.projectsNav} ${arrow}</a></div>
    <div class="work-row">${projects.map((id,i)=>{
      const [name,type,desc,alt]=w.products[i]
      return `<article class="work-entry"><a class="project-link" href="#work/${id}">
        <figure class="product-figure product-${id}"><img src="./studio/projects/${pictures[i]}-home.webp" srcset="./studio/projects/${pictures[i]}-home.webp ${[280,760,760][i]}w, ./studio/projects/${pictures[i]}.webp ${[375,1180,1050][i]}w" sizes="(max-width: 740px) 94vw, 350px" width="${[375,1180,1050][i]}" height="${[1021,732,656][i]}" alt="${alt}" loading="lazy" decoding="async"><span class="figure-ref" aria-hidden="true">P—0${i+1}</span></figure>
        <div class="product-info"><p>${type}</p><h3><bdi>${name}</bdi>${diagonal}</h3><span>${desc}</span><small class="release-label"><span class="status-dot" aria-hidden="true"></span>${t.status[i]}</small></div>
      </a></article>`
    }).join('')}</div></section>`
}

function homepage(w,lang) {
  const t=editorial[lang]
  return `<div class="hero-band"><div class="wrap hero">
    <div class="hero-copy"><p class="eyeline studio-position">${t.role}</p>
      <h1><span>${t.headlines[0]}</span> <span>${t.headlines[1]}</span></h1>
      <p class="hero-lead">${t.intro}</p>
      <div class="hero-actions"><a class="primary-action" href="#contact">${w.discuss} ${diagonal}</a><a class="secondary-action" href="#work">${w.explore} ${arrow}</a></div>
    </div>
    <div class="assembly-bay"><span class="datum datum-a" aria-hidden="true"></span><span class="datum datum-b" aria-hidden="true"></span>${architecture(lang)}</div>
    </div></div>
    ${productFigures(w,lang)}
    ${labStrip(lang)}
    <section class="offers-band"><div class="wrap offers"><div class="offers-heading"><p class="eyeline">${w.nav[1]}</p><h2>${w.offers}</h2><a href="#services" class="text-link">${w.allOffers} ${arrow}</a></div>
    <div class="offer-list">${w.services.map(([title,desc],i)=>`<a class="offer-link" href="#services/${serviceIds[i]}"><span class="offer-no" aria-hidden="true">0${i+1}</span><div><h3>${title}</h3><p>${desc}</p></div>${arrow}</a>`).join('')}</div></div></section>
    <section class="wrap audiences"><h2>${w.teams}</h2><div class="audience-links">${w.paths.map(([title,desc],i)=>`<a href="#for/${audienceIds[i]}"><h3>${title} ${arrow}</h3><p>${desc}</p></a>`).join('')}</div></section>`
}

function footer(route,lang,w) {
  const t=copy[lang], prefix=lang==='en'?'':lang+'/'
  const group=route.split('/')[0]
  const sheetNo=({home:1,work:2,services:3,about:4,contact:5,for:3,'ai-studio':6})[group]
  return `<footer class="studio-footer"><div class="wrap">
    <div class="footer-top"><div><a class="footer-brand" href="#top" aria-label="${w.home}">${brandMark()}</a><p>${w.footer}</p></div>
    <div class="footer-signature"><span>${w.signature}</span><div class="horizon" aria-hidden="true">${mountains()}</div></div>
    <div class="footer-contact"><a href="#contact">${w.discuss} ${diagonal}</a><a href="mailto:${contact.email}"><bdi>${contact.email}</bdi></a></div></div>
    <div class="footer-base"><span class="sheet-id">${w.sheet} <bdi>0${sheetNo} / 06</bdi></span><nav aria-label="${w.footerNav}"><a href="./${prefix}blog/">${t.journal}</a><a href="./code-rush/">${t.game}</a><a href="./${prefix}privacy.html">${t.privacy}</a><a href="./${prefix}terms.html">${t.terms}</a></nav></div>
    </div></footer>`
}

export function page(lang='en',route='home') {
  const w=text[lang]
  let body
  if(route==='home') body=homepage(w,lang)
  else if(route==='work'||route.startsWith('work/')) body=detailSheet(route,lang)
  else if(route==='ai-studio') body=labPage(lang)
  else if(route==='contact') body=inquirySheet(lang)
  else body=practiceSheet(route,lang)
  const markup=`<div class="sheet"><a class="skip-link" href="#main">${copy[lang].skip}</a>${header(route,lang,w)}
  <main id="main" class="${route==='home'?'overview':'detail-drawing wrap'}" tabindex="-1">${body}</main>${footer(route,lang,w)}</div>`
  return localizeLinks(markup,route,lang)
}
