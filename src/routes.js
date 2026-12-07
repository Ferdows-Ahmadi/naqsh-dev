import { copy } from './content.js'

export const offerings = ['mvp-development', 'business-software', 'ai-automation', 'web-mobile', 'engineering-partnerships']
export const audiences = ['startups', 'agency-partners', 'organizations']
export const routes = [
  'home','work', 'work/futsal', 'work/zhandark', 'work/darmalton', 'work/tickjot', 'work/gold', 'work/journal', 'work/akhtari',
  'services', ...offerings.map(id => 'services/' + id), 'about', 'contact', 'ai-studio', ...audiences.map(id => 'for/' + id),
]

const aliases = {
  top: 'home', 'ai-studio': 'ai-studio', archive: 'work', products: 'work', process: 'about',
  'services/product': 'services/mvp-development', 'services/ai': 'services/ai-automation',
  'services/design': 'services', 'services/cloud': 'services', 'services/data': 'services',
}

export function legacyRoute(hash) {
  const key = hash.replace(/^#/, '')
  return routes.includes(key) ? key : Object.hasOwn(aliases, key) ? aliases[key] : null
}

export function legacyAnchor(hash) {
  const match = /^#services\/(design|cloud|data)$/.exec(hash)
  return match ? '#discipline-' + match[1] : ''
}

export function directory(route, lang) {
  return (lang === 'en' ? '' : lang + '/') + (route === 'home' ? '' : route + '/')
}

export function rootPath(route, lang) {
  const depth = directory(route, lang).split('/').filter(Boolean).length
  return depth ? '../'.repeat(depth) : './'
}

// Local links also work when Pages mounts the complete site below /naqsh-dev/.
export function localizeLinks(html, route, lang) {
  const root = rootPath(route, lang)
  return html.replace(/(href|src)="\.\/([^"]*)"/g, (_, attr, path) => `${attr}="${root}${path}"`)
    .replace(/srcset="([^"]+)"/g, (_, items) => `srcset="${items.replaceAll('./', root)}"`)
    .replace(/href="#([^"]+)"/g, (link, target) => {
      const [key, query] = target.split('?')
      const destination = legacyRoute(key)
      return destination ? `href="${root}${directory(destination, lang)}${query ? '?' + query : ''}"` : link
    })
}

const pashtoCatalog={
 home:['د ټکنالوژۍ سټوډیو','نقش په کابل کې خپل ډیجیټلي محصولات جوړوي او د ادارو او نويو کاروبارونو لپاره سافټویر، وېب، موبایل او هوښیار سیستمونه جوړوي.'],
 work:['پروژې او محصولات','د نقش محصولات، د مشتریانو پروژې او د ډیزاین بېلګې له انځورونو او تفصیلي معلوماتو سره وګورئ.'],
 services:['د سافټویر انجینري خدمتونه','د محصول لومړۍ نسخه، د کاروبار سافټویر، مصنوعي ځیرکتیا، وېب او موبایل، او تخنیکي همکاري.'],
 about:['زموږ سټوډیو او د کار بڼه','په کابل کې زموږ خپلواکه سټوډیو وپېژنئ او وګورئ چې له اړتیا پېژندنې نه تر ډیزاین، ازموینې او خپرېدو پورې څنګه کار کوو.'],
 contact:['د خپلې پروژې په اړه خبرې وکړئ','د خپلې پروژې اړتیا، موخه او وخت ولیکئ، او د برېښنالیک یا واټس‌اپ له لارې اړیکه ونیسئ.'],
 'ai-studio':['د نقش د مصنوعي ځیرکتیا سټوډیو','د نقش د مصنوعي ځیرکتیا څانګه د AI محصولات او څېړنیزې تجربې جوړوي. د څانګې او د موجودو خدمتونو توپیر وګورئ.'],
 'services/mvp-development':['د محصول لومړۍ نسخه','یو ریښتینی ضرورت وټاکئ، کاري نمونه وازمویئ او لومړۍ ګټوره نسخه کاروونکو ته ورسوئ.'],
 'services/business-software':['د کاروبار ځانګړی سافټویر','لاسي بکینګ، تایید یا راپور ورکول په داسې سیستم بدل کړئ چې ستاسو ټیم ته مناسب وي.'],
 'services/ai-automation':['مصنوعي ځیرکتیا او اتومات','یوه مشخصه دنده وټاکئ، نمونه جوړه کړئ او د ارزونې معیار او انساني کتنه له پیله روښانه کړئ.'],
 'services/web-mobile':['د وېب او موبایل انجینري','د وېب او موبایل لپاره څوژبنۍ او د ساتنې وړ اپلېکېشنونه له ډیزاین نه تر خپرېدو پورې جوړ کړئ.'],
 'services/engineering-partnerships':['تخنیکي همکاري','د پلي کولو، سیستمونو نښلولو، ازموینې او سپارلو لپاره له نقش سره تخنیکي همکاري وکړئ.'],
 'for/startups':['د نويو کاروبارونو لپاره محصولات','د یوه کاروونکي له اړتیا پیل کړئ، پخوانۍ بېلګې وګورئ او د محصول د لومړۍ نسخې طرحه جوړه کړئ.'],
 'for/agency-partners':['د ډیجیټلي اژانسونو لپاره همکاري','د مشتری په پروژه کې د ډیزاین سپارلو، تخنیکي جوړولو او ازموینې لپاره شریک ومومئ.'],
 'for/organizations':['د ادارو او مؤسسو لپاره ډیجیټلي سیستمونه','د څوژبني خپراوي او اداري چارو بېلګې وګورئ او د خپل ټیم اړتیاوې راسره شریکې کړئ.'],
}
const catalog = {
  'ai-studio': [['Naqsh AI Studio','Explore the dedicated artificial intelligence division of Naqsh, its research direction, products in development, and AI engineering services available separately.'],['استودیوی هوش مصنوعی نقش','با بخش تخصصی هوش مصنوعی نقش، مسیر پژوهش و محصولات در حال توسعه آشنا شوید. خدمات مهندسی هوش مصنوعی جداگانه ارائه می‌شوند.']],
  home: [
    ['Technology studio and product engineering', 'Naqsh builds its own digital products and partners with organizations on software engineering, web and mobile applications, artificial intelligence, and automation.'],
    ['استودیوی مهندسی محصولات دیجیتال', 'نقش استودیوی مستقل در کابل است. برای کسب‌وکارها، نهادها و تیم‌های نوپا نرم‌افزار سفارشی، نسخهٔ نخست محصول و سیستم‌های هوشمند می‌سازیم.'],
  ],
  work: [
    ['Work and products', 'Explore studio products, commissioned websites and interface studies. See the interfaces, product decisions and working destinations behind seven Naqsh projects.'],
    ['نمونه‌کارها و محصولات', 'محصولات استودیو، وب‌سایت‌های سفارشی و نمونه‌های طراحی را همراه با تصاویر واقعی، شرح کار و پیوند پروژه‌ها ببینید.'],
  ],
  services: [
    ['Software engineering services', 'Explore five ways to work with Naqsh, from startup MVP development and custom business software to AI prototypes and engineering partnerships.'],
    ['خدمات مهندسی نرم‌افزار', 'با خدمات نقش، از ساخت نسخهٔ نخست محصول و نرم‌افزار تجارتی تا نمونه‌های هوش مصنوعی و همکاری مهندسی، آشنا شوید.'],
  ],
  about: [
    ['About the studio and our process', 'Meet the independent engineering studio in Kabul. Follow the six stages of a project from problem discovery and prototyping through validation and deployment.'],
    ['دربارهٔ استودیو و شیوهٔ کار', 'با استودیوی مستقل نقش در کابل و شش مرحلهٔ کار آن، از شناخت نیاز تا طراحی، آزمایش و راه‌اندازی محصول آشنا شوید.'],
  ],
  contact: [
    ['Discuss your project', 'Prepare a project inquiry for Naqsh Digital Studio. Share your goals, requirements and timeline by email, or contact the studio directly.'],
    ['گفتگو دربارهٔ پروژه', 'نیازها، هدف و زمان‌بندی پروژهٔ خود را برای استودیوی دیجیتال نقش بنویسید و از راه ایمیل یا واتس‌اپ در تماس شوید.'],
  ],
  'services/mvp-development': [['Startup MVP development', 'Define the smallest useful release, try a working prototype and build an initial product that your startup can put in users’ hands.'],['ساخت نسخهٔ نخست محصول', 'برای کسب‌وکار نوپای خود نیاز اصلی را مشخص کنید، نمونهٔ قابل آزمایش بسازید و نسخهٔ نخست محصول را در اختیار کاربران بگذارید.']],
  'services/business-software': [['Custom business software', 'Turn a manual booking, approval or reporting workflow into a purpose-built business application with the people who use it.'],['نرم‌افزار سفارشی کسب‌وکار', 'برای رزرو، تأیید درخواست یا گزارش‌دهی سازمان خود نرم‌افزار بسازید و روندهای دستی را با همکاری کاربران ساده کنید.']],
  'services/ai-automation': [['AI prototyping and intelligent automation', 'Scope a focused automation or machine learning prototype, agree how to evaluate it and decide where human review belongs.'],['نمونه‌سازی هوش مصنوعی و خودکارسازی', 'یک روند مناسب برای خودکارسازی یا یادگیری ماشین را انتخاب کنید و روش ارزیابی و محل بازبینی انسانی را از آغاز مشخص سازید.']],
  'services/web-mobile': [['Web and mobile product engineering', 'Design and engineer connected web and mobile experiences, including multilingual interfaces, product workflows and a maintainable release.'],['مهندسی محصولات وب و موبایل', 'برای وب و موبایل تجربهٔ کاربری هماهنگ، رابط چندزبانه و نرم‌افزاری بسازید که تیم شما بتواند آن را نگهداری کند.']],
  'services/engineering-partnerships': [['Engineering partnerships for agencies', 'Bring Naqsh into a defined part of an existing delivery team for implementation, integration, testing and a clear technical handover.'],['همکاری مهندسی با آژانس‌ها', 'برای پیاده‌سازی، یکپارچه‌سازی، آزمایش و تحویل مستند بخشی از پروژه با تیم نقش همکاری کنید.']],
  'for/startups': [['Product engineering for startup founders', 'Plan a first release around one user need. Explore examples of independent studio products and prepare a focused MVP brief.'],['مهندسی محصول برای تیم‌های نوپا', 'نسخهٔ نخست محصول را بر پایهٔ یک نیاز واقعی برنامه‌ریزی کنید، نمونه‌های کار را ببینید و طرح آغاز پروژه را بنویسید.']],
  'for/agency-partners': [['Engineering delivery for digital agencies', 'Find a technical partner for a specific build or integration. See how design handoff, review, testing and client-owned deliverables can work.'],['همکاری تخنیکی برای آژانس‌های دیجیتال', 'برای ساخت یا یکپارچه‌سازی بخشی از پروژه، شریک تخنیکی انتخاب کنید و دربارهٔ تحویل طرح، بازبینی و آزمایش بخوانید.']],
  'for/organizations': [['Digital systems for NGOs and organizations', 'Explore multilingual publishing and operational software for organizations, including genuine examples of public-interest work.'],['سیستم‌های دیجیتال برای نهادها و مؤسسات', 'نمونه‌های نشر چندزبانه و نرم‌افزارهای عملیاتی را برای نهادها و مؤسسات ببینید و نیاز تیم خود را با ما شریک سازید.']],
}

export function metadata(route, lang) {
  const project = route.startsWith('work/') && copy[lang].projects.find(p => route === 'work/' + p.id)
  const [name, description] = project ? [project.id === 'futsal' ? (lang === 'en' ? 'Futsal V16' : 'فوټسال V16') : project.name, project.desc] : lang === 'ps' ? pashtoCatalog[route] : catalog[route][lang === 'fa' ? 1 : 0]
  const studio = ({en:'Naqsh Digital Studio',fa:'استودیوی دیجیتال نقش',ps:'د نقش ډیجیټلي سټوډیو'})[lang]
  return { name, title: name + ' · ' + studio, description, canonical: 'https://naqsh.dev/' + directory(route,lang) }
}
