export const locales = ['en', 'fa', 'ps'] as const;
export type Locale = (typeof locales)[number];
export const languageNames = { en: 'English', fa: 'دری', ps: 'پښتو' };
export const languageTags = { en: 'en', fa: 'fa-AF', ps: 'ps-AF' } as const;
export function pageLocale(path: string): Locale {
  const segment = path.split('/')[1];
  return segment === 'fa' || segment === 'ps' ? segment : 'en';
}
export type Translation = readonly [string, string, string];
export const labels = {
  home: ['Home', 'خانه', 'کور'],
  services: ['Services', 'خدمات', 'خدمتونه'],
  products: ['Products', 'محصولات', 'محصولات'],
  portfolio: ['Portfolio', 'نمونه‌کارها', 'زموږ کارونه'],
  about: ['About', 'دربارهٔ نقش', 'د نقش په اړه'],
  team: ['Team', 'تیم', 'ډله'],
  careers: ['Careers', 'همکاری با ما', 'له موږ سره کار'],
  contact: ['Contact', 'تماس', 'اړیکه'],
} as const;
export type Page = keyof typeof labels;
export const titles: Record<Page, Translation> = {
  home: ['Engineering ideas. Building possibilities.', 'مفکوره‌های شما، محصولات فردا.', 'ستاسې نظرونه، د سبا محصولات.'],
  services: ['What can we build together?', 'با هم چه می‌توانیم بسازیم؟', 'په ګډه څه جوړولی شو؟'],
  products: ['Products from the studio', 'محصولات استودیو', 'د سټوډیو محصولات'],
  portfolio: ['Our work', 'نمونه‌کارهای نقش', 'زموږ کارونه'],
  about: [
    'An independent technology studio in Kabul',
    'یک استودیوی مستقل تکنالوژی در کابل',
    'په کابل کې د ټکنالوژۍ یوه خپلواکه سټوډیو',
  ],
  team: ['The people behind Naqsh', 'با تیم نقش آشنا شوید', 'د نقش له ډلې سره وپېژنئ'],
  careers: ['Work with Naqsh', 'با نقش کار کنید', 'له نقش سره کار وکړئ'],
  contact: ['Discuss your project', 'دربارهٔ پروژه‌تان بگویید', 'د خپلې پروژې په اړه راته ووایئ'],
};
export const descriptions: Record<Page, Translation> = {
  home: [
    'We bring technology, engineering and creativity together to build innovative digital products, intelligent systems and meaningful experiences.',
    'ما تکنالوژی، مهندسی و خلاقیت را به هم پیوند می‌دهیم تا محصولات نوآورانهٔ دیجیتال و سیستم‌های هوشمند بسازیم و برای کاربران تجربه‌هایی ارزشمند پدید آوریم.',
    'موږ ټکنالوژي، انجینري او نوښتګر فکر سره یوځای کوو، څو نوي ډیجیټلي محصولات او هوښیار سیسټمونه جوړ کړو او خلکو ته داسې تجربې برابرې کړو چې ارزښت ورته ولري.',
  ],
  services: [
    'Bring us the task you want to make easier. We work on the interfaces people see and the systems that keep the work moving.',
    'بگویید کدام کار را می‌خواهید آسان‌تر کنید. از صفحه‌ای که کاربر می‌بیند تا سیستمی که در پشت آن کار می‌کند، هر دو را با توجه به همان نیاز می‌سازیم.',
    'راته ووایئ کوم کار اسانه کول غواړئ. موږ هم هغه برخه طرحه کوو چې خلک یې کاروي او هم هغه سیسټم جوړوو چې کار پرې پرمخ ځي.',
  ],
  products: [
    'Explore Naqsh products for sport, pharmacy, trade journaling, retail, petroleum management and applied AI. Each listing shows its current stage of development or release.',
    'محصولات نقش را در بخش‌های ورزش، دواخانه، ثبت معاملات، مدیریت فروشگاه، مدیریت مواد نفتی و هوش مصنوعی کاربردی بشناسید. مرحلهٔ توسعه یا عرضهٔ هر محصول مشخص شده است.',
    'د ورزش، درملتون، معاملو ثبت، پلورنځي او نفتي موادو مدیریت، او عملي مصنوعي ځیرکتیا لپاره د نقش محصولات وګورئ. د هر محصول د پراختیا یا خپرېدو پړاو څرګند شوی دی.',
  ],
  portfolio: [
    'Explore the interfaces behind our studio products, client commissions and other selected projects.',
    'محصولات نقش، پروژه‌های سفارشی و دیگر نمونه‌کارهای ما را از نزدیک ببینید.',
    'د نقش خپل محصولات، د پېرودونکو په غوښتنه جوړې شوې پروژې او زموږ نور غوره شوي کارونه وګورئ.',
  ],
  about: [
    'We build products of our own and develop software for organizations. Working in Afghanistan shapes the questions we ask about language, access and how people use technology.',
    'در نقش، هم محصولات خود را می‌سازیم و هم برای نهادها نرم‌افزار توسعه می‌دهیم. کار در افغانستان به ما آموخته است که زبان کاربران، امکانات دسترسی و عادت‌های روزمرهٔ آنان را در طراحی در نظر بگیریم.',
    'موږ خپل محصولات جوړوو او د ادارو لپاره سافټویر هم پراختیا ورکوو. په افغانستان کې کار کول موږ ته راښيي چې ژبه، لاسرسی او د خلکو ورځني عادتونه څنګه د محصول پر طرحه اغېز کوي.',
  ],
  team: [
    'Our work brings software engineering, design and applied research together in Kabul.',
    'تیم ما در کابل روی پروژه‌هایی کار می‌کند که مهندسی نرم‌افزار، طراحی و پژوهش کاربردی را به هم پیوند می‌دهند.',
    'په کابل کې د سافټویر انجینري، ډیزاین او عملي څېړنه په ګډو پروژو کې سره یوځای کوو.',
  ],
  careers: [
    'If you would like to work with the studio, introduce yourself and share a piece of work that shows how you think.',
    'اگر می‌خواهید با ما کار کنید، خودتان را معرفی کنید و نمونه‌ای از کارتان بفرستید که نشان دهد چگونه یک مشکل را حل کرده‌اید.',
    'که له سټوډیو سره کار کول غواړئ، ځان راوپېژنئ او د خپل کار یوه بېلګه راولېږئ چې د ستونزو د حل لاره مو وښيي.',
  ],
  contact: [
    'Tell us what you want to build, who will use it and where you need a hand. Prepare an email brief or reach us directly.',
    'بگویید چه می‌خواهید بسازید، چه کسانی از آن استفاده می‌کنند و در کجا به کمک نیاز دارید. می‌توانید شرح کوتاه پروژه را برای ایمیل آماده کنید یا مستقیم با ما تماس بگیرید.',
    'راته ووایئ څه جوړوئ، څوک به یې کاروي او په کومه برخه کې مرستې ته اړتیا لرئ. د خپلې پروژې لنډیز د برېښنالیک لپاره چمتو کړئ یا مستقیمه اړیکه ونیسئ.',
  ],
};
export const localized = (pair: Translation, lang: Locale) => pair[locales.indexOf(lang)];
export const link = (page: Page, lang: Locale) =>
  (lang === 'en' ? '/' : '/' + lang + '/') + (page === 'home' ? '' : page + '/');
export const channels = {
  email: 'hello@naqsh.dev',
  whatsapp: 'https://wa.me/93749290370',
  instagram: 'https://www.instagram.com/naqshdev/',
  facebook: 'https://www.facebook.com/profile.php?id=61589005521585',
};
type Service = { icon: string; title: Translation; description: Translation };
export const services: Service[] = [
  {
    icon: 'code',
    title: ['Software engineering', 'مهندسی نرم‌افزار', 'د سافټویر انجینري'],
    description: [
      'Custom systems for the records, decisions and permissions your organization works with.',
      'برای ادارهٔ شما سیستم‌هایی می‌سازیم که ثبت اسناد، پیگیری تصمیم‌ها و تعیین صلاحیت دسترسی را آسان می‌کنند.',
      'ستاسې د ادارې لپاره داسې سیسټمونه جوړوو چې اسناد، پرېکړې او د لاسرسي واکونه پکې تنظیم کړئ.',
    ],
  },
  {
    icon: 'world',
    title: ['Web development', 'توسعهٔ وب', 'د وېب پراختیا'],
    description: [
      'Websites, portals and web applications that help people find information and finish a task.',
      'وب‌سایت‌ها، پورتال‌ها و برنامه‌های تحت وب برای یافتن معلومات و انجام کار.',
      'وېبپاڼې، پورټلونه او وېب اپلېکېشنونه چې خلک پکې معلومات ومومي او خپل کار بشپړ کړي.',
    ],
  },
  {
    icon: 'device-mobile',
    title: ['Mobile application development', 'توسعهٔ اپلیکیشن موبایل', 'د موبایل اپلېکېشنونو پراختیا'],
    description: [
      'Accessible mobile interfaces and cross-platform applications built around the way people use a phone.',
      'اپلیکیشن‌هایی برای سیستم‌عامل‌های مختلف موبایل می‌سازیم و نیازهای دسترسی کاربران را در طراحی در نظر می‌گیریم.',
      'د بېلابېلو موبایلونو لپاره د لاسرسي وړ اپلېکېشنونه جوړوو او د خلکو د کارولو عادتونه په پام کې نیسو.',
    ],
  },
  {
    icon: 'brain',
    title: ['Artificial intelligence', 'هوش مصنوعی', 'مصنوعي ځیرکتیا'],
    description: [
      'Machine learning and AI integrations tested against examples from the task they need to perform.',
      'ابزارهای یادگیری ماشین و هوش مصنوعی را به سیستم شما وصل می‌کنیم و کارایی آن‌ها را با نمونه‌هایی از کار واقعی می‌سنجیم.',
      'د ماشین زده‌کړې او مصنوعي ځیرکتیا وسیلې ستاسې له سیسټم سره نښلوو او د هماغه کار پر بېلګو یې ازمویو.',
    ],
  },
  {
    icon: 'settings-automation',
    title: ['Business automation', 'خودکارسازی کارهای اداری', 'د اداري چارو اتومات کول'],
    description: [
      'Connect forms, approvals and reporting so staff can follow a task from start to finish.',
      'فورم‌ها، تأییدها و گزارش‌ها را به هم وصل می‌کنیم تا کارمندان هر درخواست را تا پایان پیگیری کنند.',
      'فورمونه، منظورۍ او راپورونه سره نښلوو، څو کارکوونکي هره غوښتنه له پیله تر پایه تعقیب کړي.',
    ],
  },
  {
    icon: 'layout',
    title: ['UI/UX design', 'طراحی رابط و تجربهٔ کاربر', 'د کارن‌مخ او کارن تجربې ډیزاین'],
    description: [
      'Map a user journey, draw the interface and test a working prototype before development.',
      'مراحل کار را از دید کاربر بررسی می‌کنیم، صفحه‌ها را طراحی می‌کنیم و پیش از توسعه، یک نمونهٔ قابل استفاده را می‌آزماییم.',
      'د کارن ګامونه معلوموو، کارن‌مخ طرحه کوو او تر پراختیا مخکې لومړنۍ کاري بڼه ازمویو.',
    ],
  },
  {
    icon: 'package',
    title: ['Digital product development', 'توسعهٔ محصولات دیجیتال', 'د ډیجیټلي محصولاتو پراختیا'],
    description: [
      'Shape a first release, build the essential workflow and plan for its maintenance.',
      'دامنهٔ نسخهٔ نخست را تعیین می‌کنیم، بخش‌های اساسی را می‌سازیم و برای نگهداری محصول برنامه می‌ریزیم.',
      'د لومړۍ نسخې حدود ټاکو، اړینې برخې جوړوو او د ساتنې لپاره یې پلان برابروو.',
    ],
  },
  {
    icon: 'bulb',
    title: ['Research and innovation', 'پژوهش و نوآوری', 'څېړنه او نوښت'],
    description: [
      'Investigate an emerging technology with a focused question and a small, testable experiment.',
      'برای شناخت یک تکنالوژی تازه، پرسشی مشخص طرح می‌کنیم و پاسخ آن را با یک آزمایش محدود می‌سنجیم.',
      'د نوې ټکنالوژۍ په اړه روښانه پوښتنه ټاکو او په یوه کوچنۍ ازموینې سره یې ځواب څېړو.',
    ],
  },
];
export const productStatuses = {
  development: ['In development', 'در حال توسعه', 'د پراختیا په حال کې'],
  prelaunch: ['Preparing for launch', 'در حال آماده‌سازی برای عرضه', 'خپرېدو ته چمتو کېږي'],
  awaitingPublication: ['Awaiting publication', 'در انتظار نشر', 'خپرېدو ته منتظر'],
  researchPreview: ['Research preview', 'نسخهٔ پژوهشی', 'څېړنیزه مخکتنه'],
} as const;

export type Project = {
  id: string;
  name: Translation;
  kind: 'product' | 'client' | 'portfolio';
  description: Translation;
  alt: Translation;
  url?: string;
  status?: keyof typeof productStatuses;
};
export const ai = {
  title: ['Naqsh AI Studio', 'استودیوی هوش مصنوعی نقش', 'د نقش د مصنوعي ځیرکتیا سټوډیو'] as Translation,
  description: [
    'A workspace in development for Afghan users to find AI tools in one place. The research version lets people try chat, translation and document workflows with prepared responses and a simulated AFN balance.',
    'در نقش، محیط کاری تازه‌ای برای کاربران افغان می‌سازیم تا ابزارهای هوش مصنوعی را در یک‌جا بیابند. در نسخهٔ پژوهشی می‌توان مراحل گفتگو، ترجمه و بررسی اسناد را با پاسخ‌های از پیش آماده و اعتبار آزمایشی به افغانی امتحان کرد.',
    'د افغان کاروونکو لپاره داسې کاري چاپېریال جوړوو چې د مصنوعي ځیرکتیا وسیلې په یوه ځای کې ومومي. په څېړنیزه نسخه کې د چټ، ژباړې او سندونو د کار لارې له مخکې چمتو شویو ځوابونو او په افغانیو د ازمایښتي اعتبار په مرسته ازمویل کېږي.',
  ] as Translation,
};

export const projects: Project[] = [
  {
    id: 'futsal',
    name: ['Futsal / MAIDAN', 'فوتسال / میدان', 'فوټسال / میدان'],
    kind: 'product',
    status: 'development',
    description: [
      'A Dari court-booking and venue-management platform. A revised version is in development, and the public site is not currently available.',
      'پلتفرم رزرو میدان فوتسال و مدیریت جمنازیوم به زبان دری. نسخهٔ بازنگری‌شدهٔ آن در حال توسعه است و وب‌سایت عمومی فعلاً در دسترس نیست.',
      'په دري ژبه د فوټسال لوبغالي د وخت نیولو او مدیریت پلاتفورم. نوې نسخه یې د پراختیا په حال کې ده او عامه وېبپاڼه اوس مهال د لاسرسي وړ نه ده.',
    ],
    alt: ['Futsal court booking interface', 'رابط رزرو میدان فوتسال', 'د فوټسال د لوبغالي د وخت نیولو پاڼه'],
  },
  {
    id: 'gold',
    name: ['GOLD Website', 'وب‌سایت مؤسسهٔ گُلد', 'د ګولډ مؤسسې وېبپاڼه'],
    kind: 'client',
    description: [
      'The Great Organization for Learning and Development publishes its projects, opportunities and institutional information.',
      'مؤسسهٔ گُلد در این وب‌سایت پروژه‌های آموزشی و انکشافی، فرصت‌ها و معلومات مربوط به فعالیت‌هایش را نشر می‌کند.',
      'د زده‌کړې او پراختیا لویه مؤسسه پر خپله وېبپاڼه پروژې، فرصتونه او د مؤسسې په اړه معلومات خپروي.',
    ],
    alt: ['GOLD institutional website', 'وب‌سایت رسمی مؤسسهٔ گُلد', 'د ګولډ مؤسسې رسمي وېبپاڼه'],
    url: 'https://www.gold.ngo/',
  },
  {
    id: 'darmalton',
    name: ['Darmalton', 'درملتون', 'درملتون'],
    kind: 'product',
    status: 'prelaunch',
    description: [
      'An online pharmacy storefront for browsing medicines, submitting prescriptions and following an order. The images show the customer app before launch.',
      'دواخانهٔ آنلاین برای جست‌وجوی دوا، فرستادن نسخهٔ داکتر و پیگیری سفارش. تصاویر، برنامهٔ مشتری را پیش از عرضه نشان می‌دهند.',
      'انلاین درملتون چې خلک پکې درمل لټوي، د ډاکټر نسخه لېږي او خپل فرمایش تعقیبوي. انځورونه له خپرېدو مخکې د پېرودونکي اپ ښيي.',
    ],
    alt: [
      'Pre-launch Darmalton customer app: actual home and medicine catalog interface captures',
      'پیش‌نمایش درملتون پیش از عرضه: تصاویر واقعی صفحهٔ نخست و فهرست دواهای برنامهٔ مشتری',
      'له خپرېدو مخکې د درملتون د پېرودونکي اپ مخکتنه: د کورپاڼې او درملو د لېست اصلي انځورونه',
    ],
  },
  {
    id: 'school',
    name: ['School Management System', 'سیستم مدیریت مکتب', 'د ښوونځي د مدیریت سیسټم'],
    kind: 'portfolio',
    description: [
      'EduTrack brings student, teacher, class and attendance records into a school management interface.',
      'مسئولان مکتب در ادیوترک معلومات شاگردان، آموزگاران، صنف‌ها و حاضری را در یک‌جا می‌بینند.',
      'د ښوونځي مسئولین په اېډیوټرېک کې د زده‌کوونکو، ښوونکو، ټولګیو او حاضرۍ معلومات په یوه ځای کې ګوري.',
    ],
    alt: ['EduTrack school dashboard overview', 'نمای عمومی سیستم مدیریت مکتب', 'د ښوونځي د مدیریت سیسټم عمومي پاڼه'],
  },
  {
    id: 'tickjot',
    name: ['TickJot', 'تیک‌جوت', 'ټېک‌جاټ'],
    kind: 'product',
    status: 'awaitingPublication',
    description: [
      'A trading journal for recording trades and reviewing the decisions behind them.',
      'دفترچه‌ای دیجیتال برای ثبت معاملات و مرور دلایلی که پشت هر تصمیم بوده است.',
      'د سوداګریزو معاملو د ثبت دفتر چې کارن پکې خپلې معاملې او د هرې پرېکړې دلیل بیا کتلی شي.',
    ],
    alt: ['TickJot trading journal interface', 'رابط دفترچهٔ ثبت معاملات تیک‌جوت', 'د ټېک‌جاټ د معاملو دفتر'],
  },
  {
    id: 'bazar',
    name: ['Bazar', 'بازار', 'بازار'],
    kind: 'product',
    status: 'development',
    description: [
      'A Dari retail management application being developed around sales, inventory, accounts and financial summaries.',
      'برنامهٔ مدیریت فروشگاه به زبان دری که برای ثبت فروش، موجودی، حساب‌ها و گزارش‌های مالی در حال توسعه است.',
      'په دري ژبه د پلورنځي د مدیریت پروګرام چې د پلور، موجودۍ، حسابونو او مالي لنډیزونو لپاره جوړېږي.',
    ],
    alt: [
      'Representative interface image of the Bazar dashboard',
      'تصویر بازسازی‌شده از نمای عمومی سیستم بازار',
      'د بازار د عمومي پاڼې بیا جوړ شوی انځور',
    ],
  },
  {
    id: 'naftyar',
    name: ['Naftyar', 'نفت‌یار', 'نفتیار'],
    kind: 'product',
    status: 'prelaunch',
    description: [
      'Business software for petroleum companies, covering transactions, stock records, accounts, receipts, payments and reports.',
      'نرم‌افزار مدیریت شرکت‌های مواد نفتی برای ثبت معاملات، موجودی، حساب‌ها، دریافت‌ها، پرداخت‌ها و راپورها.',
      'د نفتي موادو د شرکتونو د مدیریت سافټویر، د معاملو، موجودۍ، حسابونو، ترلاسه کونې، ورکړې او راپورونو لپاره.',
    ],
    alt: [
      'Abstract petroleum storage and accounting illustration',
      'تصویر مفهومی ذخیرهٔ مواد نفتی و حسابداری',
      'د نفتي موادو د زېرمو او حسابدارۍ مفهومي انځور',
    ],
  },
  {
    id: 'ai-studio',
    name: ai.title,
    kind: 'product',
    status: 'researchPreview',
    description: ai.description,
    alt: [
      'Actual public guest view of the Naqsh AI research workspace',
      'نمای واقعی نسخهٔ پژوهشی فضای کاری هوش مصنوعی نقش برای مهمان',
      'د نقش د مصنوعي ځیرکتیا د څېړنیز کاري چاپېریال اصلي عامه مخ د مېلمه لپاره',
    ],
    url: 'https://ai.naqsh.dev/',
  },
  {
    id: 'zhandark',
    name: ['ZhandarkDaily', 'روزنامهٔ ژاندارک', 'ژاندارک ورځپاڼه'],
    kind: 'client',
    description: [
      'A multilingual newsroom covering Afghanistan, with topic sections, investigative reporting and search.',
      'رسانه‌ای چندزبانه برای پوشش رویدادهای افغانستان، با بخش‌های موضوعی، گزارش‌های تحقیقی و جست‌وجوی خبر.',
      'څوژبې رسنۍ چې د افغانستان پېښې پوښي او د موضوعاتو، څېړنیزو راپورونو او خبرونو د لټون برخې لري.',
    ],
    alt: ['ZhandarkDaily front page', 'صفحهٔ نخست روزنامهٔ ژاندارک', 'د ژاندارک ورځپاڼې لومړۍ پاڼه'],
    url: 'https://www.zhandarkdaily.com/',
  },
  {
    id: 'kabul',
    name: ['Kabul Times News', 'کابل تایمز نیوز', 'کابل ټایمز نیوز'],
    kind: 'portfolio',
    description: [
      'Readers can search reporting or browse politics, economy, society and other news sections in English and Persian.',
      'خوانندگان می‌توانند خبرها را جست‌وجو کنند یا گزارش‌های سیاسی، اقتصادی و اجتماعی را به فارسی و انگلیسی بخوانند.',
      'لوستونکي په انګلیسي او فارسي خبرونه لټولی او د سیاست، اقتصاد او ټولنې راپورونه لوستلی شي.',
    ],
    alt: ['Kabul Times News front page', 'صفحهٔ نخست کابل تایمز نیوز', 'د کابل ټایمز نیوز لومړۍ پاڼه'],
    url: 'https://kabultimesnews.com/',
  },
  {
    id: 'daycare',
    name: ['Akhtari Family Daycare', 'کودکستان خانوادگی اختری', 'د اختري کورنی وړکتون'],
    kind: 'portfolio',
    description: [
      'A daycare management application with family records, schedules and monthly reports for the center.',
      'برنامهٔ مدیریت کودکستان برای تنظیم معلومات خانواده‌ها، تقسیم اوقات و گزارش‌های ماهانه.',
      'د وړکتون د چارو پروګرام چې د کورنیو معلومات، مهالوېشونه او میاشتني راپورونه پکې تنظیمېږي.',
    ],
    alt: [
      'Akhtari daycare sign-in screen',
      'صفحهٔ ورود به برنامهٔ کودکستان اختری',
      'د اختري وړکتون پروګرام ته د ننوتلو پاڼه',
    ],
  },
];
