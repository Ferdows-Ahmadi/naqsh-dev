import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { posts } from '../public/blog/posts.js'
import { articleEdition, blogRoute, editionMetadata, langPrefix, languageLinks, languages, renderBlog, themeControl } from '../public/blog/blog.js'
import { pashtoPolicies } from './publishing-pashto.js'

const domain = 'https://naqsh.dev/'
const langKeys = Object.keys(languages)
const locale = { en: 'en_US', fa: 'fa_AF', ps: 'ps_AF' }
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const escapeJson = value => JSON.stringify(value).replaceAll('<', '\\u003c')
const direction = lang => lang === 'en' ? 'ltr' : 'rtl'
const localizedPath = (route, lang) => langPrefix(lang) + route
const rootFrom = path => '../'.repeat(path.split('/').filter(Boolean).length - (path.endsWith('/') ? 0 : 1)) || './'
const policyCopy = {
  en: { studio: 'Naqsh Digital Studio', home: 'Studio home', nav: 'Document navigation', skip: 'Skip to content', error: 'Page unavailable.', visit: 'Visit Naqsh Digital Studio', credit: '© 2026 Naqsh Digital Studio. All rights reserved.',
    privacy: ['Privacy Policy', 'How Naqsh Digital Studio handles information from visits and project inquiries.'],
    terms: ['Terms of Service', 'Terms for using the Naqsh Digital Studio website and working with the studio.'],
    settings: ['Language and appearance preferences', 'The site can use your browser’s language settings and your device’s time zone to suggest a language. We do not request your GPS location or send these settings to a location service. Your language and appearance choices are saved in your browser.'],
  },
  fa: { studio: 'استودیوی دیجیتال نقش', home: 'صفحهٔ نخست استودیو', nav: 'راهنمای سند', skip: 'رفتن به محتوای اصلی', error: 'این صفحه در دسترس نیست.', visit: 'بازگشت به استودیوی دیجیتال نقش', credit: '© ۲۰۲۶ استودیوی دیجیتال نقش. تمام حقوق محفوظ است.',
    privacy: ['پالیسی حفظ حریم خصوصی', 'شیوهٔ برخورد استودیوی دیجیتال نقش با معلومات بازدیدکنندگان و درخواست‌های پروژه.'],
    terms: ['شرایط خدمات', 'شرایط استفاده از وب‌سایت استودیوی دیجیتال نقش و همکاری با استودیو.'],
    settings: ['ترجیحات زبان و ظاهر', 'وب‌سایت می‌تواند برای پیشنهاد زبان از تنظیمات زبان مرورگر و منطقهٔ زمانی دستگاه شما استفاده کند. ما موقعیت دقیق شما را از طریق جی‌پی‌اس درخواست نمی‌کنیم و این تنظیمات را به خدمات موقعیت‌یابی نمی‌فرستیم. انتخاب زبان و ظاهر در مرورگر شما ذخیره می‌شود.'],
  },
  ps: { studio: 'نقش ډیجیټل سټوډیو', home: 'د سټوډیو کورپاڼه', nav: 'د سند لارښود', skip: 'اصلي منځپانګې ته ورتګ', error: 'دا مخ د لاسرسي وړ نه دی.', visit: 'نقش ډیجیټل سټوډیو ته ورشئ', credit: '© ۲۰۲۶ نقش ډیجیټل سټوډیو. ټول حقونه خوندي دي.',
    privacy: ['د محرمیت تګلاره', 'نقش ډیجیټل سټوډیو د لیدنو او د پروژو د غوښتنو معلومات څنګه کاروي.'],
    terms: ['د خدمت شرطونه', 'د نقش ډیجیټل سټوډیو د وېب‌پاڼې د کارولو او له سټوډیو سره د کار کولو شرطونه.'],
    settings: ['د ژبې او بڼې خوښونې', 'وېب‌پاڼه کولای شي د ژبې د وړاندیز لپاره ستاسو د براوزر د ژبې او د وسیلې د وخت‌سیمې امستنې وکاروي. موږ د جي‌پي‌اېس کره ځای نه غواړو او دا امستنې د ځای‌موندنې خدمت ته نه لېږو. د ژبې او بڼې ټاکنې ستاسو په براوزر کې خوندي کېږي.'],
  },
}

export const publishingRoutes = [blogRoute(''), ...posts.map(post => blogRoute(post.slug)), 'privacy.html', 'terms.html']
  .map(route => Object.fromEntries(langKeys.map(lang => [lang, localizedPath(route, lang)])))

function makeHead(route, lang, meta, article) {
  const canonical = domain + localizedPath(route, lang)
  const image = domain + (article?.socialImage?.slice(1) ?? 'studio/projects/studio-cover.jpg')
  const schema = { '@context': 'https://schema.org', '@type': article ? 'Article' : 'WebPage', name: meta.title, url: canonical,
    description: meta.description, inLanguage: languages[lang], ...(article ? { headline: article.title, datePublished: article.publishedAt, image,
      author: {'@type': 'Organization', name: 'Naqsh Digital Studio', url: domain} } : {}) }
  return `<title>${escape(meta.title)}</title>
    <meta name="description" content="${escape(meta.description)}">
    <link rel="canonical" href="${canonical}">
    ${langKeys.map(id => `<link rel="alternate" hreflang="${languages[id]}" href="${domain + localizedPath(route, id)}">`).join('\n    ')}
    <link rel="alternate" hreflang="x-default" href="${domain + route}">
    <meta property="og:site_name" content="Naqsh Digital Studio">
    <meta property="og:locale" content="${locale[lang]}">
    ${langKeys.filter(id => id !== lang).map(id => `<meta property="og:locale:alternate" content="${locale[id]}">`).join('\n    ')}
    <meta property="og:type" content="${article ? 'article' : 'website'}">
    <meta property="og:url" content="${canonical}">
    <meta property="og:title" content="${escape(meta.title)}">
    <meta property="og:description" content="${escape(meta.description)}">
    <meta property="og:image" content="${image}">
    <meta property="og:image:alt" content="${escape(meta.imageAlt ?? policyCopy[lang].studio)}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escape(meta.title)}">
    <meta name="twitter:description" content="${escape(meta.description)}">
    <meta name="twitter:image" content="${image}">
    <meta name="twitter:image:alt" content="${escape(meta.imageAlt ?? policyCopy[lang].studio)}">
    <script type="application/ld+json">${escapeJson(schema)}</script>`
}

function document(route, lang, root, head, stylesheet, body, error = false) {
  const base = error && lang === 'en' ? '<base href="/"><script>if(location.hostname.endsWith(".github.io")&&location.pathname.startsWith("/naqsh-dev/"))document.querySelector("base").href="/naqsh-dev/"</script>' : ''
  return `<!doctype html>
<html lang="${languages[lang]}" dir="${direction(lang)}" data-publishing-lang="${lang}"${error ? ' data-error-page' : ''}>
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#102636">
    ${base}
    ${head}
    <link rel="icon" href="${root}studio/icon.png" type="image/png">
    <script src="${root}studio/documents.js"></script>
    <link rel="stylesheet" href="${root}${stylesheet}">
    <link rel="stylesheet" href="${root}studio/documents.theme.css">
  </head>
  <body${error ? ' class="error-page"' : ''} data-publishing-route="${escape(route)}">
    ${body}
  </body>
</html>
`
}

function renderPolicy(route, lang, root, article, error = false) {
  const w = policyCopy[lang], home = root + langPrefix(lang)
  return `<div class="document-sheet"><a class="document-skip" href="#main">${w.skip}</a>
      <header>
        <a href="${home}" aria-label="${w.home}"><img class="wordmark" src="${root}studio/naqsh-wordmark.png" alt="${w.studio}" width="480" height="148"></a>
        <nav class="document-nav" aria-label="${w.nav}"><a href="${home}">${w.home}</a>${languageLinks(root, route, lang)}${themeControl(lang)}</nav>
      </header>
      <main id="main" tabindex="-1"><article class="document-content" dir="${direction(lang)}">${error ?
    `<p class="eyebrow">${lang === 'en' ? '404' : '۴۰۴'}</p><h1>${w.error}</h1><p><a class="visit" href="${home}">${w.visit}</a></p>` : article}</article></main>
      <footer>${w.credit}</footer>
    </div>`
}

function policyArticle(source, policy, lang) {
  const pattern = lang === 'en' ? /<article class="en-only document-content"[^>]*>([\s\S]*?)<\/article>/ : /<article class="fa-only document-content"[^>]*>([\s\S]*?)<\/article>/
  const article = lang === 'ps' ? pashtoPolicies[policy] : source.match(pattern)?.[1]
  if (!article) throw new Error(`Missing ${policy} text for ${lang}`)
  if (policy !== 'privacy') return article
  const [title, body] = policyCopy[lang].settings
  const updated = {en: 'Last updated: December 7, 2026', fa: 'آخرین به‌روزرسانی: ۷ دسمبر ۲۰۲۶', ps: 'وروستی بدلون: د ۲۰۲۶ د ډسمبر ۷مه'}
  return article.replace(/(<p class="updated">)[^<]+(<\/p>)/, `$1${updated[lang]}$2`).replace(/(<h2>[^<]+<\/h2>\s*<p>[^<]*<a (?:dir="ltr" )?href="mailto:hello@naqsh\.dev">[\s\S]+)$/, `<h2>${title}</h2><p>${body}</p>$1`)
}

async function writePage(buildDir, route, lang, html) {
  const relative = localizedPath(route, lang) + (route.endsWith('/') ? 'index.html' : '')
  await mkdir(dirname(join(buildDir, relative)), { recursive: true })
  await writeFile(join(buildDir, relative), html)
}

export async function renderPublishingPages(buildDir) {
  const privacy = await readFile(new URL('../public/privacy.html', import.meta.url), 'utf8')
  const terms = await readFile(new URL('../public/terms.html', import.meta.url), 'utf8')
  await Promise.all(langKeys.flatMap(lang => [
    ...['', ...posts.map(post => post.slug)].map(slug => {
      const route = blogRoute(slug), root = rootFrom(localizedPath(route, lang)), meta = editionMetadata(slug, lang)
      return writePage(buildDir, route, lang, document(route, lang, root, makeHead(route, lang, meta, articleEdition(slug, lang)), 'blog/style.css', renderBlog(slug, lang, root)))
    }),
    ...Object.entries({ privacy, terms }).map(([policy, source]) => {
      const route = policy + '.html', root = rootFrom(localizedPath(route, lang)), w = policyCopy[lang]
      const meta = { title: w[policy][0] + ' · ' + w.studio, description: w[policy][1] }
      return writePage(buildDir, route, lang, document(route, lang, root, makeHead(route, lang, meta), 'studio/documents.css', renderPolicy(route, lang, root, policyArticle(source, policy, lang))))
    }),
    (() => {
      const route = '404.html', root = rootFrom(localizedPath(route, lang)), w = policyCopy[lang]
      return writePage(buildDir, route, lang, document(route, lang, root, `<title>${escape(w.error + ' · ' + w.studio)}</title><meta name="robots" content="noindex">`, 'studio/documents.css', renderPolicy(route, lang, root, '', true), true))
    })(),
  ]))
}
