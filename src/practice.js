import { psPractice } from './ps-content.js'

const offers = {
  'mvp-development': {
    figure: 'product', evidence: 'futsal',
    en: {
      title: 'Startup MVP development',
      summary: 'Test the one task your first users need to complete.',
      problem: 'You have an idea and a list of possible features. Before committing to the whole list, you need to see whether someone can get a useful result from the product.',
      approach: 'Together we pick a first user, their most important task and a sign that the task worked. We prototype that journey and build the smallest release that can answer your question.',
      deliverables: ['A first-release brief with the essential features and the decisions still open.', 'A clickable prototype for early user feedback.', 'A working release, deployment notes and a backlog informed by the first tests.'],
      process: 'Share the idea and what you have learned from potential users. Review the prototype with them, then agree on what goes into the first build. We test the finished journey together before release.',
      ask: 'Who would try the first version, and what would make it useful to them?',
    },
    fa: {
      title: 'ساخت نسخهٔ نخست محصول برای کسب‌وکارهای نوپا',
      summary: 'مهم‌ترین کاری را که نخستین کاربران باید انجام دهند، در عمل بیازمایید.',
      problem: 'یک فکر و فهرستی از امکانات احتمالی دارید. پیش از سرمایه‌گذاری روی همهٔ آن‌ها باید ببینید که یک نفر چگونه می‌تواند از محصول نتیجهٔ دلخواه خود را بگیرد.',
      approach: 'با هم کاربر نخست، مهم‌ترین کار او و نشانهٔ موفقیت آن کار را مشخص می‌کنیم. مسیر انجام آن کار را در یک نمونه می‌آزماییم و نسخه‌ای می‌سازیم که به پرسش اصلی شما پاسخ بدهد.',
      deliverables: ['شرح نسخهٔ نخست، امکانات ضروری و تصمیم‌هایی که هنوز باز اند.', 'نمونهٔ قابل آزمایش برای گرفتن نظر کاربران نخستین.', 'نسخهٔ قابل استفاده، راهنمای راه‌اندازی و فهرست گام‌های بعدی بر اساس آزمایش‌ها.'],
      process: 'فکر خود و آنچه از کاربران احتمالی آموخته‌اید با ما شریک سازید. نمونه را با آنان بررسی می‌کنیم و دربارهٔ امکانات نسخهٔ نخست به توافق می‌رسیم. پیش از نشر، مسیر کامل را با هم می‌آزماییم.',
      ask: 'چه کسی نسخهٔ نخست را امتحان می‌کند و چه چیزی آن را برای او مفید می‌سازد؟',
    },
  },
  'business-software': {
    figure: 'data', evidence: 'darmalton',
    en: {
      title: 'Custom business software',
      summary: 'Turn a recurring handoff, booking or approval into a shared workflow.',
      problem: 'An order arrives in a message, moves to a spreadsheet and needs a phone call to confirm its status. As the work changes hands, people lose track of who owns the next step.',
      approach: 'We follow one real transaction with the people who handle it. Together we define a shared record, the permitted actions and the exceptions that need a person’s attention.',
      deliverables: ['A workflow map showing roles, decisions and handoffs.', 'An internal tool, booking system or dashboard built around the agreed process.', 'A tested handover guide for staff and the person maintaining the system.'],
      process: 'Show us an ordinary workday and an example that went wrong. Your team reviews a first workflow with sample records before we implement reporting, access rules or connections to other tools.',
      ask: 'Where does your team enter the same information twice?',
    },
    fa: {
      title: 'نرم‌افزار اختصاصی برای کاروبار',
      summary: 'رزرو، تأیید درخواست یا سپردن کار به همکار بعدی را در یک سیستم تنظیم کنید.',
      problem: 'سفارش در یک پیام می‌رسد، در جدول ثبت می‌شود و برای معلوم‌شدن وضعیت آن به تماس تیلفونی نیاز است. وقتی کار از یک نفر به نفر دیگر سپرده می‌شود، مسئول گام بعدی روشن نمی‌ماند.',
      approach: 'یک معاملهٔ واقعی را با کسانی که آن را پیش می‌برند دنبال می‌کنیم. با هم معلوم می‌کنیم چه معلوماتی باید یک‌جا ثبت شود، چه کسی حق کدام تغییر را دارد و کدام مورد به بررسی انسانی نیاز دارد.',
      deliverables: ['نقشهٔ روند کار با مسئولیت‌ها، تصمیم‌ها و مراحل سپردن کار.', 'ابزار داخلی، سیستم رزرو یا صفحهٔ گزارش‌دهی مطابق روند مورد توافق.', 'راهنمای آزمایش‌شده برای کارمندان و مسئول نگهداری سیستم.'],
      process: 'یک روز عادی کار و یک مورد مشکل‌ساز را نشان دهید. تیم شما روند اولیه را با معلومات نمونه می‌آزماید. سپس گزارش‌ها، صلاحیت‌های دسترسی و اتصال به ابزارهای دیگر را می‌سازیم.',
      ask: 'تیم شما کدام معلومات را بیش از یک بار ثبت می‌کند؟',
    },
  },
  'ai-automation': {
    figure: 'ai', evidence: null,
    en: {
      title: 'AI prototyping and automation',
      summary: 'Find out which parts of a repetitive task software can handle reliably.',
      problem: 'A team spends time classifying items, checking documents or extracting the same fields. A model could help, but the cost of a wrong answer depends on the task.',
      approach: 'We start with a small set of suitable examples and a repeatable test. We compare a simple rule with a model-based prototype and define when a person should review the result.',
      deliverables: ['A task definition, a permitted sample set and an evaluation plan.', 'An experimental prototype with a simple baseline for comparison.', 'A review of errors, limits and the work needed before any deployment.'],
      process: 'Agree on the task and acceptable errors before building. Review examples of both correct and incorrect outputs. Use the findings to decide whether to refine the prototype, integrate it or stop.',
      ask: 'What task would you test, and what would happen if an answer were wrong?',
    },
    fa: {
      title: 'نمونه‌سازی با هوش مصنوعی و خودکارسازی',
      summary: 'بیازمایید که نرم‌افزار کدام بخش کار تکراری را با دقت مورد نیاز انجام داده می‌تواند.',
      problem: 'یک تیم برای دسته‌بندی موارد، بررسی اسناد یا استخراج معلومات تکراری وقت می‌گذارد. مدل می‌تواند کمک کند، اما پیامد پاسخ نادرست به نوع کار بستگی دارد.',
      approach: 'با چند نمونهٔ مناسب و یک آزمایش قابل تکرار آغاز می‌کنیم. نتیجهٔ یک قاعدهٔ ساده را با نمونهٔ مبتنی بر مدل مقایسه می‌کنیم و معلوم می‌سازیم چه وقت باید یک نفر نتیجه را بررسی کند.',
      deliverables: ['تعریف دقیق کار، مجموعهٔ نمونه‌های مجاز و طرح ارزیابی.', 'نمونهٔ آزمایشی همراه با یک روش ساده برای مقایسه.', 'بررسی خطاها، محدودیت‌ها و کارهای لازم پیش از راه‌اندازی.'],
      process: 'پیش از ساخت، دربارهٔ وظیفه و حد قابل قبول خطا توافق می‌کنیم. نمونه‌های پاسخ درست و نادرست را با هم می‌بینیم. بر پایهٔ نتیجه تصمیم می‌گیریم که آزمایش را ادامه دهیم، آن را به سیستم وصل کنیم یا متوقف سازیم.',
      ask: 'کدام کار را می‌خواهید بیازمایید و پاسخ نادرست چه پیامدی دارد؟',
    },
  },
  'web-mobile': {
    figure: 'web', evidence: 'zhandark',
    en: {
      title: 'Web and mobile product engineering',
      summary: 'Build a product people can use across devices, languages and screen sizes.',
      problem: 'A desk-based view often breaks down when someone needs to book, read or submit information on a phone. Switching languages can also change the order and space an interface needs.',
      approach: 'We map the core journeys across devices, decide which platforms the product requires and build from shared interaction rules. Language, form errors and slow connections shape the design from the start.',
      deliverables: ['A device and language plan with the user journeys in scope.', 'A responsive web product or a scoped mobile application with its supporting services.', 'Checks of navigation, forms, accessibility and the agreed release targets.'],
      process: 'Bring the devices and languages that matter to your audience. Try the same task on an early phone and desktop prototype. We build, test and document the release against that agreed scope.',
      ask: 'Which devices and languages matter most to the people using your product?',
    },
    fa: {
      title: 'مهندسی محصولات وب و موبایل',
      summary: 'محصولی بسازید که روی دستگاه‌ها، زبان‌ها و اندازه‌های مختلف صفحه قابل استفاده باشد.',
      problem: 'صفحه‌ای که روی کمپیوتر خوب کار می‌کند، گاهی برای رزرو، مطالعه یا فرستادن معلومات از موبایل دشوار است. تغییر زبان نیز می‌تواند ترتیب اجزا و فضای مورد نیاز را تغییر دهد.',
      approach: 'کارهای اصلی کاربر را در هر دستگاه بررسی می‌کنیم، پلتفرم‌های ضروری را مشخص می‌سازیم و قواعد مشترک کار با محصول را می‌نویسیم. زبان، خطاهای فورم و انترنت ضعیف از آغاز در طراحی در نظر گرفته می‌شوند.',
      deliverables: ['طرح دستگاه‌ها، زبان‌ها و کارهایی که محصول باید پوشش دهد.', 'محصول وب سازگار با اندازهٔ صفحه یا برنامهٔ موبایل با امکانات مشخص و خدمات پشتیبان.', 'بررسی پیمایش، فورم‌ها، دسترس‌پذیری و شرایط مورد توافق برای نشر.'],
      process: 'دستگاه‌ها و زبان‌های مهم برای مخاطبان‌تان را معرفی کنید. در نمونهٔ اولیه یک کار را روی موبایل و کمپیوتر امتحان کنید. محصول را مطابق همان حدود می‌سازیم، می‌آزماییم و مستند می‌کنیم.',
      ask: 'کاربران محصول شما بیشتر از کدام دستگاه‌ها و زبان‌ها استفاده می‌کنند؟',
    },
  },
  'engineering-partnerships': {
    figure: 'cloud', evidence: 'zhandark',
    en: {
      title: 'Engineering partnerships',
      summary: 'Give a defined part of a build to an engineering partner who can hand it back clearly.',
      problem: 'Your agency or product team owns a delivery, but a specific integration, interface or release needs engineering capacity. The boundary between the teams has to be clear.',
      approach: 'We agree on a work package with a technical owner on each side. Repository access, review rules and acceptance checks are settled before implementation.',
      deliverables: ['A statement of scope covering dependencies, ownership and acceptance.', 'Reviewable implementation in the agreed environment.', 'Test results, integration notes and a handover to your team.'],
      process: 'Share a brief, a design or an existing system. We review constraints, work through changes in agreed increments and demonstrate the implementation against the acceptance criteria.',
      ask: 'Which part of the build would you like another team to own?',
    },
    fa: {
      title: 'همکاری با تیم‌های مهندسی',
      summary: 'بخشی مشخص از پروژه را به یک همکار تخنیکی بسپارید و آن را با مستندات روشن تحویل بگیرید.',
      problem: 'مسئولیت تحویل یک پروژه با آژانس یا تیم محصول شماست، اما برای یک اتصال، رابط کاربری یا نشر مشخص به ظرفیت تخنیکی بیشتری نیاز دارید. مرز مسئولیت دو تیم باید روشن باشد.',
      approach: 'روی یک بخش مشخص کار و یک مسئول تخنیکی از هر طرف توافق می‌کنیم. دسترسی به مخزن کُد، روش بازبینی و معیارهای پذیرش پیش از اجرا روشن می‌شوند.',
      deliverables: ['شرح محدودهٔ کار شامل وابستگی‌ها، مسئولیت‌ها و شرایط پذیرش.', 'پیاده‌سازی قابل بازبینی در محیط مورد توافق.', 'نتایج آزمایش، یادداشت‌های اتصال و تحویل کار به تیم شما.'],
      process: 'شرح کار، یک طرح یا سیستم فعلی را با ما شریک سازید. محدودیت‌ها را بررسی می‌کنیم، تغییرات را بخش‌به‌بخش پیش می‌بریم و نتیجه را با معیارهای پذیرش می‌سنجیم.',
      ask: 'مسئولیت کدام بخش پروژه را می‌خواهید به تیم دیگری بسپارید؟',
    },
  },
}

for (const [id, entry] of Object.entries(offers)) entry.ps = psPractice.offers[id]

export function serviceOptions(lang = 'en') {
  return Object.entries(offers).map(([id, offer]) => ({ id, title: offer[lang].title }))
}

const disciplines = {
  product: {
    en: ['Software and product engineering', 'Connect the actions users take to the rules behind them. A booking needs an available slot, a person who owns it and a clear outcome if it changes.'],
    fa: ['مهندسی نرم‌افزار و محصول', 'کار کاربر را به قواعدی وصل می‌کنیم که نرم‌افزار باید رعایت کند. برای رزرو باید وقت خالی، مسئول رزرو و نتیجهٔ تغییر آن مشخص باشد.'],
  },
  ai: {
    en: ['AI and machine learning', 'Frame one testable question, compare a model with a simpler baseline and inspect the errors before deciding where it belongs in the workflow.'],
    fa: ['هوش مصنوعی و یادگیری ماشین', 'یک پرسش قابل آزمایش تعریف می‌کنیم، مدل را با یک روش ساده‌تر می‌سنجیم و پیش از تعیین جای آن در کار، خطاهایش را بررسی می‌کنیم.'],
  },
  web: {
    en: ['Web and mobile development', 'Carry the same task from a large screen to a phone. Adapt navigation, reading order and input to the device people actually have.'],
    fa: ['توسعهٔ وب و موبایل', 'مسیر انجام یک کار را روی صفحهٔ بزرگ و موبایل می‌سازیم. پیمایش، ترتیب خواندن و واردکردن معلومات را با دستگاهی که کاربر دارد عیار می‌کنیم.'],
  },
  design: {
    en: ['Interface and experience design', 'Make decisions visible before code is written. Test the order of a form, the wording of a choice and the way an error helps someone recover.'],
    fa: ['طراحی رابط و تجربهٔ کاربر', 'پیش از نوشتن کُد، تصمیم‌ها را در نمونهٔ قابل دید نشان می‌دهیم. ترتیب فورم، متن گزینه‌ها و راه اصلاح خطا را با کاربر می‌آزماییم.'],
  },
  cloud: {
    en: ['Cloud and infrastructure', 'Plan how a change moves from a local build to a public release, who controls access and how the team can return to a known working version.'],
    fa: ['خدمات ابری و زیربنا', 'معلوم می‌کنیم که تغییر از محیط ساخت چگونه به نسخهٔ عمومی می‌رسد، چه کسی دسترسی را اداره می‌کند و تیم چگونه به نسخهٔ سالم قبلی برمی‌گردد.'],
  },
  data: {
    en: ['Data and analytics', 'Start with a decision someone needs to make. Define the records, totals and time periods behind the view so the numbers can be checked.'],
    fa: ['داده‌ها و تحلیل', 'کار را از تصمیمی آغاز می‌کنیم که باید گرفته شود. ثبت‌ها، مجموع‌ها و دوره‌های زمانی گزارش را مشخص می‌سازیم تا بتوان ارقام را بررسی کرد.'],
  },
}

for (const [id, entry] of Object.entries(disciplines)) entry.ps = psPractice.disciplines[id]

// The diagrams explain a decision or relationship within each discipline.
// They are schematic examples. They do not depict measured product results.
const plates = {
  product: `<g class="pr-wire"><path d="M39 56H76M108 56H145M167 42V22H91V39"/><path d="m70 52 6 4-6 4m69-8 6 4-6 4M87 34l4 5 4-5"/></g>
    <circle class="pr-face" cx="25" cy="56" r="14"/><path class="pr-face" d="m92 39 17 17-17 17-17-17Z"/><rect class="pr-face" x="145" y="42" width="43" height="28" rx="2"/>
    <path class="pr-bright" d="m18 56 5 5 9-10m129 5 4 4 7-8"/> `,
  ai: `<path class="pr-wire" d="M24 14V86H200M45 80l117-52"/><path class="pr-guide" d="m60 82 107-48M40 75l110-49"/>
    <g class="pr-samples"><circle cx="51" cy="36" r="3.5"/><circle cx="74" cy="50" r="3.5"/><circle cx="90" cy="33" r="3.5"/><circle cx="116" cy="38" r="3.5"/><circle cx="66" cy="61" r="3.5"/>
    <path d="m92 73 5-5m-5 0 5 5m24-6 5-5m-5 0 5 5m21-20 5-5m-5 0 5 5m13 11 5-5m-5 0 5 5m11-23 5-5m-5 0 5 5"/></g><circle class="pr-active" cx="109" cy="51" r="5"/>`,
  web: `<rect class="pr-face" x="17" y="20" width="116" height="65" rx="2"/><path class="pr-wire" d="M17 31h116M64 85v7m-15 0h32"/>
    <path class="pr-bright" d="M26 41h44v30H26zM78 43h43m-43 8h32m-32 13h24"/><rect class="pr-face" x="151" y="24" width="39" height="66" rx="3"/>
    <path class="pr-bright" d="M158 37h25v16h-25zM158 60h25m-25 7h18"/><path class="pr-wire" d="M165 30h11m-10 54h9"/>`,
  design: `<rect class="pr-face" x="17" y="20" width="88" height="67" rx="2"/><path class="pr-wire" d="M26 31h37m-37 8h68v12H26zM26 61h39v13H26z"/>
    <path class="pr-bright" d="m76 61 5 14 3-6 7-2Z"/><path class="pr-guide" d="M100 60h28v-8h15"/><rect class="pr-face" x="143" y="35" width="57" height="35" rx="2"/>
    <circle class="pr-wire" cx="156" cy="52" r="6"/><path class="pr-bright" d="m153 52 2 2 4-5M167 48h22m-22 8h15"/>`,
  cloud: `<path class="pr-face" d="m17 39 20-8 20 8-20 9Zm0 0v22l20 9 20-9V39m-20 9v22"/><path class="pr-wire" d="M64 54h27m-5-4 5 4-5 4M133 54h23m-5-4 5 4-5 4"/>
    <rect class="pr-face" x="94" y="42" width="36" height="24"/><path class="pr-bright" d="m104 54 5 4 11-11"/>
    <path class="pr-face" d="M161 34h35v12h-35zm0 15h35v12h-35zm0 15h35v12h-35z"/><path class="pr-wire" d="M167 40h3m-3 15h3m-3 15h3"/>
    <path class="pr-guide" d="M180 80v7h-69V74m-4 4 4-5 4 5"/>`,
  data: `<rect class="pr-face" x="18" y="27" width="67" height="53"/><path class="pr-wire" d="M18 38h67m-67 14h67m-67 14h67M41 38v42M52 44h19m-19 15h11m-11 14h15M94 54h23m-6-4 6 4-6 4"/>
    <path class="pr-wire" d="M124 26v55h75"/><g class="pr-face"><path d="M135 80V43h12v37Zm21 0V59h12v21Zm21 0V50h12v30Z"/></g><path class="pr-bright" d="M135 43h12m9 16h12m9-9h12"/>`,
}

function plate(key) {
  return `<svg class="pr-plate" viewBox="0 0 216 104" fill="none" aria-hidden="true" focusable="false">${plates[key]}</svg>`
}

const stages = {
  ps: psPractice.stages,
  en: [
    ['Discovery', 'Describe the work and the people doing it. Walk us through one real example.', 'A short problem brief naming the users, the decision to make and the open questions.'],
    ['Design', 'Help choose which tasks matter first and which constraints we must respect.', 'An agreed scope and a map of the main screens, roles and decisions.'],
    ['Prototype', 'Try the core journey with your team or an intended user. Show us where it gets confusing.', 'A testable prototype and a record of the changes agreed before engineering.'],
    ['Engineering', 'Review working increments and resolve questions about rules, content or integrations.', 'Working software in a review environment, with changes recorded as it develops.'],
    ['Validation', 'Use representative examples and agree on what should happen when something goes wrong.', 'Test results, resolved issues and a list of known limits for the release.'],
    ['Deployment', 'Confirm who can publish, who owns the accounts and who looks after the product.', 'The release, handover notes and an agreed plan for any ongoing support.'],
  ],
  fa: [
    ['شناخت مسئله', 'کار و کسانی را که آن را انجام می‌دهند معرفی کنید. یک مورد واقعی را با هم مرور می‌کنیم.', 'شرح کوتاه مسئله، کاربران آن، تصمیمی که باید گرفت و پرسش‌های باز.'],
    ['طراحی', 'در انتخاب کارهای مهم‌تر و روشن‌ساختن محدودیت‌ها سهیم شوید.', 'محدودهٔ مورد توافق و نقشهٔ صفحه‌های اصلی، نقش‌ها و تصمیم‌ها.'],
    ['نمونه‌سازی', 'مسیر اصلی را با تیم خود یا یکی از کاربران آینده امتحان کنید و بخش‌های مبهم را نشان دهید.', 'نمونهٔ قابل آزمایش و فهرست تغییراتی که پیش از ساخت بر آن‌ها توافق شده است.'],
    ['مهندسی', 'بخش‌های آماده را مرور کنید و به پرسش‌های مربوط به قواعد کار، محتوا یا اتصال سیستم‌ها پاسخ دهید.', 'نرم‌افزار قابل آزمایش در محیط بازبینی، همراه با ثبت تغییرات در جریان ساخت.'],
    ['آزمایش و اعتبارسنجی', 'چند مثال نمایندهٔ کار واقعی را بیازمایید و دربارهٔ رفتار درست سیستم هنگام بروز مشکل توافق کنید.', 'نتایج آزمایش، مشکلات رفع‌شده و محدودیت‌های شناخته‌شدهٔ نسخه.'],
    ['راه‌اندازی', 'مسئول نشر، مالک حساب‌ها و مسئول نگهداری محصول را تعیین کنید.', 'نسخهٔ منتشرشده، یادداشت‌های تحویل و برنامهٔ مورد توافق برای پشتیبانی بعدی.'],
  ],
}

const audiences = {
  startups: {
    service: 'mvp-development', project: 'futsal',
    en: {
      label: 'For startups and entrepreneurs', title: 'Give your first users one good reason to come back.',
      intro: 'A first release can teach you something before you commit to a larger build. Start with one audience, one job and one question you need the product to answer.',
      questions: 'Decisions for a first release',
      items: [['Choose a first user', 'Describe someone specific who has the problem today. How do they solve it now?'], ['Find the first useful outcome', 'A player who reserves a court has completed a task. A visitor who opens a list of venues may still have work left to do.'], ['Agree what to learn', 'Decide which actions, failures and comments you will review before adding more features.']],
      ask: 'Bring a sketch, a few interview notes or simply a description of the task.',
    },
    fa: {
      label: 'برای کسب‌وکارهای نوپا و کارآفرینان', title: 'برای کاربران نخستین دلیلی بسازید که دوباره برگردند.',
      intro: 'نسخهٔ نخست می‌تواند پیش از ساخت محصول بزرگ‌تر به یک پرسش مهم پاسخ دهد. از یک گروه مشخص، یک کار و یک پرسشی آغاز کنید که می‌خواهید با محصول بیازمایید.',
      questions: 'تصمیم‌های مهم برای نسخهٔ نخست',
      items: [['کاربر نخست را مشخص کنید', 'کسی را در نظر بگیرید که همین امروز با مشکل روبه‌رو است. اکنون چگونه آن را حل می‌کند؟'], ['نخستین نتیجهٔ مفید را پیدا کنید', 'بازیکنی که میدان را رزرو می‌کند به نتیجه رسیده است. کسی که فقط فهرست میدان‌ها را می‌بیند شاید هنوز چند گام دیگر در پیش داشته باشد.'], ['مشخص کنید چه می‌خواهید بیاموزید', 'پیش از افزودن امکانات بیشتر، تعیین کنید که کدام کارها، خطاها و نظرهای کاربران را مرور خواهید کرد.']],
      ask: 'یک طرح، چند یادداشت گفتگو یا فقط شرح کاری را که کاربر باید انجام دهد بفرستید.',
    },
  },
  'agency-partners': {
    service: 'engineering-partnerships', project: 'zhandark',
    en: {
      label: 'For digital agencies', title: 'Keep the client relationship. Share the engineering work.',
      intro: 'When a brief is clear but your delivery team is at capacity, give us a defined part of the build. Start by agreeing where your team’s responsibility ends and ours begins.',
      questions: 'A handoff both teams can use',
      items: [['The brief', 'Share the approved design, technical constraints and the decisions your client has already made.'], ['The review', 'Name a reviewer on each side and agree how changes enter the project. A working preview gives both teams the same thing to inspect.'], ['The return', 'Define what your technical owner needs to take the work back: readable changes, acceptance checks and release notes.']],
      ask: 'Tell us where the work will live and what your team needs at handover.',
    },
    fa: {
      label: 'برای آژانس‌های دیجیتال', title: 'رابطه با مشتری نزد شما می‌ماند؛ کار مهندسی را با هم پیش می‌بریم.',
      intro: 'وقتی شرح پروژه روشن است اما تیم شما فرصت کافی ندارد، یک بخش مشخص ساخت را به ما بسپارید. نخست تعیین می‌کنیم که مسئولیت هر تیم از کجا آغاز می‌شود و در کجا پایان می‌یابد.',
      questions: 'تحویل کاری که برای هر دو تیم روشن باشد',
      items: [['شرح کار', 'طرح تأییدشده، محدودیت‌های تخنیکی و تصمیم‌های قبلی مشتری را شریک سازید.'], ['بازبینی', 'از هر تیم یک بازبین تعیین کنید و دربارهٔ روش واردکردن تغییرات توافق کنید. یک پیش‌نمایش عملی به هر دو تیم امکان می‌دهد همان نسخه را بررسی کنند.'], ['تحویل به تیم شما', 'مشخص کنید که مسئول تخنیکی شما به چه نیاز دارد: تغییرات قابل فهم، آزمایش‌های پذیرش و یادداشت‌های نشر.']],
      ask: 'بگویید کار در کدام محیط انجام می‌شود و تیم شما هنگام تحویل به چه نیاز دارد.',
    },
  },
  organizations: {
    service: 'business-software', project: 'zhandark',
    en: {
      label: 'For NGOs and organizations', title: 'Build around the people doing the work.',
      intro: 'A reporting tool or multilingual website has to fit the way staff, contributors and readers already work. Start with the handoff that costs people the most time.',
      questions: 'Questions from the field',
      items: [['Who enters and reviews information?', 'Map the path from the person who records an item to the person who needs to act on it. Agree who can see or change each part.'], ['Which languages and devices are essential?', 'Test representative content with the people who read it, including right-to-left layouts and smaller screens.'], ['What can you share for discovery?', 'Use a blank form, an anonymized example or a public report to explain the workflow. Discuss access needs before exchanging any sensitive material.']],
      ask: 'Describe one form, publication or reporting task your team would like to improve.',
    },
    fa: {
      label: 'برای مؤسسه‌های غیردولتی و سازمان‌ها', title: 'سیستم را مطابق کار کسانی بسازید که از آن استفاده می‌کنند.',
      intro: 'ابزار گزارش‌دهی یا وب‌سایت چندزبانه باید با روش کار کارمندان، همکاران و خوانندگان سازگار باشد. از مرحله‌ای آغاز کنید که هنگام سپردن کار به نفر بعدی بیشترین وقت را می‌گیرد.',
      questions: 'پرسش‌هایی دربارهٔ کار در محل',
      items: [['چه کسی معلومات را ثبت و چه کسی آن را بازبینی می‌کند؟', 'مسیر معلومات را از ثبت تا اقدام دنبال کنید و روی صلاحیت دیدن یا تغییر هر بخش توافق کنید.'], ['کدام زبان‌ها و دستگاه‌ها ضروری اند؟', 'محتوای نمونه را همراه خوانندگان آن بیازمایید. صفحه‌های راست‌به‌چپ و نمایشگرهای کوچک را هم در نظر بگیرید.'], ['برای شناخت کار چه می‌توانید شریک سازید؟', 'با یک فورم خالی، نمونهٔ بدون مشخصات شخصی یا گزارش عمومی روند کار را توضیح دهید. پیش از تبادل معلومات حساس، دسترسی مورد نیاز را روشن سازید.']],
      ask: 'یک فورم، نشریه یا کار گزارش‌دهی را معرفی کنید که تیم شما می‌خواهد بهتر سازد.',
    },
  },
}

for (const [id, entry] of Object.entries(audiences)) entry.ps = psPractice.audiences[id]

const examples = {
  futsal: { image: 'futsal-venue.webp', width: 375, height: 1021,
    en: ['Futsal V16', 'Players look for a court while venue managers organize the schedule. The booking screen brings those two sides of the product together.', 'Futsal V16 venue booking interface'],
    fa: ['فوتسال <bdi>V16</bdi>', 'بازیکنان میدان می‌جویند و مدیران جمنازیوم برنامهٔ ساعت‌ها را تنظیم می‌کنند. صفحهٔ رزرو این دو بخش محصول را با هم وصل می‌کند.', 'رابط کاربری رزرو جمنازیوم در فوتسال V16'] },
  darmalton: { image: 'darmalton-store.webp', width: 375, height: 865,
    en: ['Darmalton', 'The pharmacy storefront connects finding a medicine with sending a prescription and following an order.', 'Darmalton medicine catalogue interface'],
    fa: ['درملتون', 'در فروشگاه دواخانه، یافتن دوا، فرستادن نسخهٔ داکتر و پیگیری سفارش در یک مسیر قرار دارند.', 'رابط کاربری فهرست دواهای درملتون'] },
  zhandark: { image: 'zhandark-front.webp', width: 1100, height: 760,
    en: ['Zhandark Daily', 'The newsroom gives Dari and English reporting their own reading order and typography. Its article pages show how the same editorial structure works in two directions.', 'Zhandark Daily newsroom interface in Dari'],
    fa: ['روزنامهٔ ژاندارک', 'در این رسانه، ترتیب خواندن و قلم برای گزارش‌های دری و انگلیسی جداگانه تنظیم شده است. صفحه‌های مقاله نشان می‌دهند که یک ساختار تحریری چگونه در دو جهت خوانده می‌شود.', 'رابط کاربری نسخهٔ دری روزنامهٔ ژاندارک'] },
}

for (const [id, entry] of Object.entries(examples)) entry.ps = psPractice.examples[id]

const words = {
  ps: psPractice.words,
  en: {
    services: 'Services', servicesTitle: 'What would you like to build?',
    servicesIntro: 'Choose an engagement around the problem in front of you. We agree on the scope, the people involved and what you should receive before development starts.',
    offers: 'Ways to work together', disciplines: 'Engineering disciplines', practicesIntro: 'The skills behind the work, from the first screen to the system that runs it.',
    audience: 'Find your starting point', startups: 'For startups', agencies: 'For agency partners', orgs: 'For NGOs and organizations',
    problem: 'The problem', approach: 'Our approach', delivery: 'Typical deliverables', process: 'How the work runs', project: 'From the portfolio',
    open: 'Read the case study', all: 'All services', discuss: 'Discuss your project', scope: 'Start a conversation', related: 'Relevant service',
    lab: 'For research and technology teams', labText: 'Bring a research question, the kinds of data you may use and the evidence you would need to make a decision. Suitability, accuracy and deployment readiness are questions for the evaluation.',
    about: 'About Naqsh', aboutTitle: 'Software starts with someone’s work.',
    aboutIntro: 'Naqsh is an independent digital product engineering studio in Kabul. We design and build software around everyday tasks, from reserving a venue to reading a report in the language you use.',
    principles: 'Engineering standards', beliefs: [
      ['Follow the task', 'Watch how someone completes a job today. The exceptions often matter as much as the usual path.'],
      ['Make the decision testable', 'Agree on what a useful result looks like. Put a working example in front of the people who will use it.'],
      ['Leave a clear handover', 'Document the decisions, release steps and known limits so the next person can maintain the product.'],
    ],
    workflow: 'From discovery to deployment', inputs: 'Your part', outputs: 'What you receive',
    work: 'Explore our work', aboutAsk: 'Tell us about one task you would like to improve.',
  },
  fa: {
    services: 'خدمات', servicesTitle: 'چه چیزی می‌خواهید بسازید؟',
    servicesIntro: 'خدمت مناسب را بر اساس مسئله‌ای که پیش رو دارید انتخاب کنید. پیش از آغاز توسعه، دربارهٔ محدودهٔ کار، افراد دخیل و آنچه تحویل می‌گیرید به توافق می‌رسیم.',
    offers: 'راه‌های همکاری', disciplines: 'رشته‌های مهندسی', practicesIntro: 'مهارت‌هایی که از طراحی نخستین صفحه تا راه‌اندازی سیستم به کار می‌گیریم.',
    audience: 'از کجا آغاز کنید؟', startups: 'برای کسب‌وکارهای نوپا', agencies: 'برای آژانس‌های همکار', orgs: 'برای مؤسسه‌ها و سازمان‌ها',
    problem: 'مسئله', approach: 'روش ما', delivery: 'آنچه معمولاً تحویل می‌گیرید', process: 'روند همکاری', project: 'نمونه‌ای از کارها',
    open: 'بررسی پروژه', all: 'همهٔ خدمات', discuss: 'دربارهٔ پروژهٔ خود بنویسید', scope: 'آغاز گفتگو', related: 'خدمت مرتبط',
    lab: 'برای تیم‌های پژوهش و تکنالوژی', labText: 'پرسش پژوهشی، نوع معلوماتی که اجازهٔ استفاده از آن را دارید و شواهد لازم برای تصمیم‌گیری را معرفی کنید. مناسب‌بودن روش، دقت و آمادگی آن برای راه‌اندازی در جریان ارزیابی روشن می‌شود.',
    about: 'دربارهٔ نقش', aboutTitle: 'ساخت نرم‌افزار از شناخت کار مردم آغاز می‌شود.',
    aboutIntro: 'نقش یک استودیوی مستقل مهندسی محصولات دیجیتال در کابل است. نرم‌افزار را مطابق کارهای روزمره طراحی می‌کنیم و می‌سازیم؛ از رزرو میدان ورزشی تا خواندن گزارش به زبان دلخواه.',
    principles: 'معیارهای مهندسی', beliefs: [
      ['کار را از نزدیک بشناسیم', 'می‌بینیم که یک نفر امروز کار خود را چگونه انجام می‌دهد. موارد استثنایی اغلب به اندازهٔ مسیر معمول اهمیت دارند.'],
      ['تصمیم را بیازماییم', 'با هم مشخص می‌کنیم که نتیجهٔ مفید چه خواهد بود. نمونهٔ عملی را به کسانی می‌دهیم که از محصول استفاده خواهند کرد.'],
      ['کار را روشن تحویل دهیم', 'تصمیم‌ها، مراحل نشر و محدودیت‌های شناخته‌شده را ثبت می‌کنیم تا مسئول بعدی بتواند از محصول نگهداری کند.'],
    ],
    workflow: 'از شناخت مسئله تا راه‌اندازی', inputs: 'سهم شما', outputs: 'آنچه تحویل می‌گیرید',
    work: 'دیدن نمونه‌کارها', aboutAsk: 'یک کاری را معرفی کنید که می‌خواهید ساده‌تر یا بهتر شود.',
  },
}

const arrow = '<svg class="pr-arrow" viewBox="0 0 20 14" fill="none" aria-hidden="true"><path d="M1 7h16m-6-5 6 5-6 5" stroke="currentColor" stroke-width="1.3"/></svg>'
const link = (href, text, style = 'text') => `<a class="pr-link pr-link--${style}" href="#${href}">${text}${arrow}</a>`
const contactRoute = id => id ? `contact?service=${id}` : 'contact'
const sectionLead = (label, title, body) => `<header class="pr-heading"><p class="pr-kicker">${label}</p><h1>${title}</h1><p class="pr-lead">${body}</p></header>`
const ask = (id, body, t) => `<section class="pr-ask"><div><h2 class="pr-kicker">${t.scope}</h2><p>${body}</p></div>${link(contactRoute(id),t.discuss,'primary')}</section>`

function proof(project, lang, t, showImage = false) {
  const example = examples[project]
  const [name, body, alt] = example[lang]
  const image = showImage ? `<a class="pr-evidence-image pr-evidence-image--${project}" href="#work/${project}" aria-label="${t.open}"><img src="./studio/projects/${example.image}" alt="${alt}" width="${example.width}" height="${example.height}" loading="lazy" decoding="async"></a>` : ''
  return `<aside class="pr-evidence${showImage ? ' pr-illustrated' : ''}">${image}<div><p class="pr-kicker">${t.project}</p><h3>${name}</h3><p>${body}</p>${link('work/'+project,t.open)}</div></aside>`
}

function serviceIndex(lang, t) {
  const offerRows = Object.entries(offers).map(([id, item]) => {
    const service = item[lang]
    return `<li><a href="#services/${id}"><h3>${service.title}</h3><p>${service.summary}</p>${arrow}</a></li>`
  }).join('')
  const fig = Object.entries(disciplines).map(([id, item]) => {
    const [name, detail] = item[lang]
    return `<li id="discipline-${id}">${plate(id)}<h3>${name}</h3><p>${detail}</p></li>`
  }).join('')
  return `<article class="pr pr-index">${sectionLead(t.services,t.servicesTitle,t.servicesIntro)}
    <section class="pr-block"><h2>${t.offers}</h2><ol class="pr-offers">${offerRows}</ol></section>
    <section class="pr-block pr-engineering"><h2>${t.disciplines}</h2><p class="pr-section-lead">${t.practicesIntro}</p><ul class="pr-disciplines">${fig}</ul></section>
    <nav class="pr-audiences" aria-label="${t.audience}"><h2>${t.audience}</h2>${link('for/startups',t.startups)}${link('for/agency-partners',t.agencies)}${link('for/organizations',t.orgs)}</nav></article>`
}

function serviceDetail(id, lang, t) {
  const item = offers[id]
  const service = item[lang]
  const evidence = item.evidence ? proof(item.evidence,lang,t) : `<aside class="pr-evidence"><div><h3>${t.lab}</h3><p>${t.labText}</p></div></aside>`
  return `<article class="pr pr-offer">
    <a class="pr-back" href="#services">${t.all}</a>
    <div class="pr-offer-top"><div>${sectionLead(t.services,service.title,service.summary)}${link(contactRoute(id),t.discuss,'primary')}</div><figure aria-label="${disciplines[item.figure][lang][0]}">${plate(item.figure)}<figcaption>${disciplines[item.figure][lang][0]}</figcaption></figure></div>
    <div class="pr-columns"><section class="pr-copy"><h2>${t.problem}</h2><p>${service.problem}</p><h2>${t.approach}</h2><p>${service.approach}</p><h2>${t.process}</h2><p>${service.process}</p></section>
    <div class="pr-side"><section class="pr-delivery"><h2>${t.delivery}</h2><ul>${service.deliverables.map(d=>`<li>${d}</li>`).join('')}</ul></section>${evidence}</div></div>
    ${ask(id,service.ask,t)}</article>`
}

function aboutPage(lang, t) {
  const steps = stages[lang].map(([name,input,output], i) => {
    const number = new Intl.NumberFormat(lang === 'ps' ? 'ps-AF' : lang === 'fa' ? 'fa-AF' : 'en', { minimumIntegerDigits: 2 }).format(i+1)
    return `<li><div class="pr-stage-key"><span aria-hidden="true">${number}</span><h3>${name}</h3></div><dl><div><dt>${t.inputs}</dt><dd>${input}</dd></div><div><dt>${t.outputs}</dt><dd>${output}</dd></div></dl></li>`
  }).join('')
  return `<article class="pr pr-about"><div class="pr-about-top">${sectionLead(t.about,t.aboutTitle,t.aboutIntro)}
    <aside class="pr-principles"><h2 class="pr-kicker">${t.principles}</h2>${t.beliefs.map(([name,body])=>`<section><h3>${name}</h3><p>${body}</p></section>`).join('')}</aside></div>
    <section class="pr-block"><h2>${t.workflow}</h2><ol class="pr-stages">${steps}</ol></section>${ask('',t.aboutAsk,t)}</article>`
}

function audiencePage(id, lang, t) {
  const item = audiences[id]
  const a = item[lang]
  return `<article class="pr pr-audience">${sectionLead(a.label,a.title,a.intro)}${link(contactRoute(item.service),t.discuss,'primary')}
    <div class="pr-audience-grid"><section><h2>${a.questions}</h2><dl class="pr-questions">${a.items.map(([name,body])=>`<div><dt>${name}</dt><dd>${body}</dd></div>`).join('')}</dl></section>
    ${proof(item.project,lang,t,true)}</div><section class="pr-related"><h2 class="pr-kicker">${t.related}</h2>${link('services/'+item.service,offers[item.service][lang].title)}</section>${ask(item.service,a.ask,t)}</article>`
}

export function practiceSheet(route, lang = 'en') {
  const t = words[lang]
  const [section, id] = route.split('/')
  if (section === 'about') return aboutPage(lang,t)
  if (section === 'for' && Object.hasOwn(audiences,id)) return audiencePage(id,lang,t)
  if (section === 'services' && Object.hasOwn(offers,id)) return serviceDetail(id,lang,t)
  return serviceIndex(lang,t)
}
