export type Locale = 'en' | 'fa';
export type Pair = readonly [string, string];
export const labels = {
  home: ['Home', 'خانه'],
  services: ['Services', 'خدمات'],
  products: ['Products', 'محصولات'],
  portfolio: ['Portfolio', 'نمونه‌کارها'],
  about: ['About', 'دربارهٔ نقش'],
  team: ['Team', 'تیم'],
  careers: ['Careers', 'همکاری با ما'],
  contact: ['Contact', 'تماس'],
} as const;
export type Page = keyof typeof labels;
export const titles: Record<Page, Pair> = {
  home: ['Engineering ideas. Building possibilities.', 'مفکوره‌های شما، محصولات فردا.'],
  services: ['What can we build together?', 'با هم چه بسازیم؟'],
  products: ['Products from the studio', 'محصولات استودیو'],
  portfolio: ['Our work', 'نمونه‌کارهای نقش'],
  about: ['An independent technology studio in Kabul', 'یک استودیوی مستقل تکنالوژی در کابل'],
  team: ['The people behind Naqsh', 'با تیم نقش آشنا شوید'],
  careers: ['Work with Naqsh', 'با نقش کار کنید'],
  contact: ['Discuss your project', 'دربارهٔ پروژه‌تان بگویید'],
};
export const descriptions: Record<Page, Pair> = {
  home: [
    'Naqsh Digital Studio brings engineering and design together to build software for everyday work, from booking a futsal court to running a shop.',
    'در استودیوی دیجیتال نقش، طراحی و مهندسی را کنار هم می‌آوریم تا برای کارهای روزمره نرم‌افزار بسازیم؛ از رزرو میدان فوتسال تا ادارهٔ یک فروشگاه.',
  ],
  services: [
    'Bring us the task you want to make easier. We work on the interfaces people see and the systems that keep the work moving.',
    'بگویید کدام کار را می‌خواهید آسان‌تر کنید. هم رابطی را طراحی می‌کنیم که کاربر می‌بیند و هم سیستمی را می‌سازیم که کار را پیش می‌برد.',
  ],
  products: [
    'Our own products grew out of specific needs in sport, pharmacy and trade journaling. Each has a different place in someone’s working day.',
    'محصولات خود نقش از نیازهای مشخص در ورزش، دواخانه و ثبت معاملات شکل گرفته‌اند. هر کدام بخشی از کار روزمرهٔ کاربران را آسان‌تر می‌کند.',
  ],
  portfolio: [
    'Explore the interfaces behind our studio products, client commissions and other selected projects.',
    'رابط‌های کاربری محصولات نقش، پروژه‌های سفارشی و دیگر کارهای منتخب ما را ببینید.',
  ],
  about: [
    'We build products of our own and develop software for organizations. Working in Afghanistan shapes the questions we ask about language, access and how people use technology.',
    'هم محصولات خود را می‌سازیم و هم برای نهادها نرم‌افزار توسعه می‌دهیم. کار در افغانستان نگاه ما را به زبان، دسترسی و شیوهٔ استفادهٔ مردم از تکنالوژی شکل داده است.',
  ],
  team: [
    'Our work brings software engineering, design and applied research together in Kabul.',
    'در کابل، مهندسی نرم‌افزار، طراحی و پژوهش کاربردی را در پروژه‌های مشترک به هم پیوند می‌دهیم.',
  ],
  careers: [
    'If you would like to work with the studio, introduce yourself and share a piece of work that shows how you think.',
    'اگر به همکاری با استودیو علاقه دارید، خود را معرفی کنید و نمونه‌ای از کارتان بفرستید که شیوهٔ حل مسئلهٔ شما را نشان دهد.',
  ],
  contact: [
    'Tell us what you want to build, who will use it and where you need a hand. Prepare an email brief or reach us directly.',
    'بگویید چه می‌خواهید بسازید، چه کسانی از آن استفاده می‌کنند و در کدام بخش به کمک نیاز دارید. می‌توانید شرح پروژه را برای ایمیل آماده کنید یا مستقیم تماس بگیرید.',
  ],
};
export const localized = (pair: Pair, lang: Locale) => pair[lang === 'fa' ? 1 : 0];
export const link = (page: Page, lang: Locale) => (lang === 'fa' ? '/fa/' : '/') + (page === 'home' ? '' : page + '/');
export const channels = {
  email: 'hello@naqsh.dev',
  whatsapp: 'https://wa.me/93749290370',
  instagram: 'https://www.instagram.com/naqshdev/',
  facebook: 'https://www.facebook.com/profile.php?id=61589005521585',
};
type Service = { icon: string; title: Pair; description: Pair };
export const services: Service[] = [
  {
    icon: 'code',
    title: ['Software engineering', 'مهندسی نرم‌افزار'],
    description: [
      'Custom systems for the records, decisions and permissions your organization works with.',
      'سیستم‌های اختصاصی برای تنظیم سوابق، تصمیم‌ها و صلاحیت‌های دسترسی در ادارهٔ شما.',
    ],
  },
  {
    icon: 'world',
    title: ['Web development', 'توسعهٔ وب'],
    description: [
      'Websites, portals and web applications that help people find information and finish a task.',
      'وب‌سایت‌ها، پورتال‌ها و برنامه‌های تحت وب برای یافتن معلومات و انجام کار.',
    ],
  },
  {
    icon: 'device-mobile',
    title: ['Mobile application development', 'توسعهٔ اپلیکیشن موبایل'],
    description: [
      'Accessible mobile interfaces and cross-platform applications built around the way people use a phone.',
      'اپلیکیشن‌های قابل دسترس برای سیستم‌عامل‌های گوناگون، متناسب با شیوهٔ استفاده از موبایل.',
    ],
  },
  {
    icon: 'brain',
    title: ['Artificial intelligence', 'هوش مصنوعی'],
    description: [
      'Machine learning and AI integrations tested against examples from the task they need to perform.',
      'یادگیری ماشین و ادغام ابزارهای هوش مصنوعی با ارزیابی روی نمونه‌های مرتبط با کار شما.',
    ],
  },
  {
    icon: 'settings-automation',
    title: ['Business automation', 'خودکارسازی کارهای اداری'],
    description: [
      'Connect forms, approvals and reporting so staff can follow a task from start to finish.',
      'فورم‌ها، تأییدها و گزارش‌ها را به هم وصل می‌کنیم تا کارمندان هر درخواست را تا پایان پیگیری کنند.',
    ],
  },
  {
    icon: 'layout',
    title: ['UI/UX design', 'طراحی رابط و تجربهٔ کاربر'],
    description: [
      'Map a user journey, draw the interface and test a working prototype before development.',
      'مسیر کاربر را مشخص می‌کنیم، رابط را طراحی می‌کنیم و پیش از توسعه، نمونهٔ قابل آزمایش می‌سازیم.',
    ],
  },
  {
    icon: 'package',
    title: ['Digital product development', 'توسعهٔ محصولات دیجیتال'],
    description: [
      'Shape a first release, build the essential workflow and plan for its maintenance.',
      'دامنهٔ نسخهٔ نخست را تعیین می‌کنیم، بخش‌های اساسی را می‌سازیم و برای نگهداری محصول برنامه می‌ریزیم.',
    ],
  },
  {
    icon: 'bulb',
    title: ['Research and innovation', 'پژوهش و نوآوری'],
    description: [
      'Investigate an emerging technology with a focused question and a small, testable experiment.',
      'یک تکنالوژی تازه را با پرسشی مشخص و آزمایشی کوچک و قابل ارزیابی بررسی می‌کنیم.',
    ],
  },
];
export type Project = {
  id: string;
  name: Pair;
  kind: 'product' | 'client' | 'portfolio';
  description: Pair;
  alt: Pair;
  url?: string;
};
export const projects: Project[] = [
  {
    id: 'futsal',
    name: ['Futsal', 'فوتسال'],
    kind: 'product',
    description: [
      'Players find a venue and reserve court time in Dari. Venue teams manage the booking schedule.',
      'بازیکنان به زبان دری جمنازیوم پیدا می‌کنند و وقت میدان را رزرو می‌کنند. مسئولان جمنازیوم برنامهٔ رزروها را مدیریت می‌کنند.',
    ],
    alt: ['Futsal court booking interface', 'رابط رزرو میدان فوتسال'],
    url: 'https://futsal.naqsh.dev/',
  },
  {
    id: 'gold',
    name: ['GOLD Website', 'وب‌سایت مؤسسهٔ گُلد'],
    kind: 'client',
    description: [
      'The Great Organization for Learning and Development publishes its projects, opportunities and institutional information.',
      'مؤسسهٔ بزرگ آموزش و انکشاف، پروژه‌ها، فرصت‌ها و معلومات مربوط به مؤسسه را نشر می‌کند.',
    ],
    alt: ['GOLD institutional website', 'وب‌سایت رسمی مؤسسهٔ گُلد'],
    url: 'https://www.gold.ngo/',
  },
  {
    id: 'darmalton',
    name: ['Darmalton', 'درملتون'],
    kind: 'product',
    description: [
      'An online pharmacy storefront for browsing medicines, submitting prescriptions and following an order.',
      'دواخانهٔ آنلاین برای جست‌وجوی دوا، فرستادن نسخهٔ داکتر و پیگیری سفارش.',
    ],
    alt: ['Darmalton pharmacy storefront', 'فروشگاه آنلاین درملتون'],
    url: 'https://darmalton.com/',
  },
  {
    id: 'school',
    name: ['School Management System', 'سیستم مدیریت مکتب'],
    kind: 'portfolio',
    description: [
      'EduTrack brings student, teacher, class and attendance records into a school management interface.',
      'در سیستم ادیوترک، مسئولان مکتب به بخش‌های شاگردان، آموزگاران، صنف‌ها و حاضری دسترسی دارند.',
    ],
    alt: ['EduTrack school sign-in screen', 'صفحهٔ ورود به سیستم مدیریت مکتب'],
  },
  {
    id: 'tickjot',
    name: ['TickJot', 'تیک‌جوت'],
    kind: 'product',
    description: [
      'A trading journal for recording trades and reviewing the decisions behind them.',
      'دفترچهٔ دیجیتال برای ثبت معاملات و بازبینی تصمیم‌هایی که به هر معامله انجامیده است.',
    ],
    alt: ['TickJot trading journal interface', 'رابط دفترچهٔ ثبت معاملات تیک‌جوت'],
    url: 'https://tickjot.com/',
  },
  {
    id: 'bazar',
    name: ['Bazar', 'بازار'],
    kind: 'portfolio',
    description: [
      'A locally operated supermarket application for sales, stock, accounts and financial summaries.',
      'برنامهٔ محلی مدیریت سوپرمارکیت برای ثبت فروش، موجودی، حساب‌ها و خلاصهٔ مالی.',
    ],
    alt: ['Representative interface image of the Bazar dashboard', 'تصویر بازسازی‌شده از نمای عمومی سیستم بازار'],
  },
  {
    id: 'zhandark',
    name: ['ZhandarkDaily', 'روزنامهٔ ژاندارک'],
    kind: 'client',
    description: [
      'A multilingual newsroom covering Afghanistan, with topic sections, investigative reporting and search.',
      'رسانه‌ای چندزبانه برای پوشش رویدادهای افغانستان، با بخش‌های موضوعی، گزارش‌های تحقیقی و جست‌وجوی خبر.',
    ],
    alt: ['ZhandarkDaily front page', 'صفحهٔ نخست روزنامهٔ ژاندارک'],
    url: 'https://www.zhandarkdaily.com/',
  },
  {
    id: 'kabul',
    name: ['Kabul Times News', 'کابل تایمز نیوز'],
    kind: 'portfolio',
    description: [
      'Readers can search reporting or browse politics, economy, society and other news sections in English and Persian.',
      'خوانندگان می‌توانند خبرها را جست‌وجو کنند یا گزارش‌های سیاسی، اقتصادی و اجتماعی را به فارسی و انگلیسی بخوانند.',
    ],
    alt: ['Kabul Times News front page', 'صفحهٔ نخست کابل تایمز نیوز'],
    url: 'https://kabultimesnews.com/',
  },
  {
    id: 'daycare',
    name: ['Akhtari Family Daycare', 'کودکستان خانوادگی اختری'],
    kind: 'portfolio',
    description: [
      'A daycare management application with family records, schedules and monthly reports for the center.',
      'برنامهٔ مدیریت کودکستان با بخش‌های ثبت خانواده‌ها، تقسیم اوقات و گزارش‌های ماهانهٔ مرکز.',
    ],
    alt: ['Akhtari daycare sign-in screen', 'صفحهٔ ورود به برنامهٔ کودکستان اختری'],
  },
];
export const ai = {
  title: ['Naqsh AI Studio', 'استودیوی هوش مصنوعی نقش'] as Pair,
  description: [
    'A workspace in development for Afghan users to find AI tools in one place. The research version lets people try chat, translation and document workflows with prepared responses and a simulated AFN balance.',
    'محیط کاری در حال توسعه برای دسترسی کاربران افغان به ابزارهای هوش مصنوعی در یک‌جا. در نسخهٔ پژوهشی، مسیرهای گفتگو، ترجمه و کار با اسناد با پاسخ‌های از پیش آماده و اعتبار آزمایشی به افغانی قابل بررسی است.',
  ] as Pair,
};
