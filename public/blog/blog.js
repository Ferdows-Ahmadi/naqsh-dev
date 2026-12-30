import { posts } from './posts.js'
import { translations as dari } from './dari.js'
import { translations as pashto } from './pashto.js'

export const languages = { en: 'en', fa: 'fa-AF', ps: 'ps-AF' }
const languageNames = { en: 'English', fa: 'دری', ps: 'پښتو' }
const themeNames = { en: 'Switch appearance', fa: 'تغییر ظاهر', ps: 'بڼه بدله کړئ' }
export const themeControl = lang => `<button class="publishing-theme" aria-label="${themeNames[lang]}" type="button" aria-pressed="false" data-publishing-theme hidden><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor"/></svg></button>`

const ui = {
  en: {
    studio: 'Digital Studio', home: 'Naqsh Digital Studio home', blog: 'Naqsh Insights', index: 'All articles', skip: 'Skip to content',
    intro: 'Notes on web design, technology, digital products, and building a credible online presence.',
    contents: 'In this article', takeaways: 'Key takeaways', share: 'Share this article', copy: 'Copy link', copied: 'Link copied', failed: 'Copy failed',
    contact: 'Start a project', credit: '© 2026 Naqsh Digital Studio. Kabul, Afghanistan.',
    nav: 'Insights navigation', back: 'Studio home', archive: 'Articles', facebook: 'Facebook', whatsapp: 'WhatsApp',
    title: 'Naqsh Insights | Web Design, Technology & Digital Products',
  },
  fa: {
    studio: 'استودیوی دیجیتال', home: 'صفحهٔ نخست استودیوی دیجیتال نقش', blog: 'یادداشت‌های نقش', index: 'همهٔ مقاله‌ها', skip: 'رفتن به محتوای اصلی',
    intro: 'یادداشت‌های استودیو دربارهٔ طراحی وب، تکنالوژی، محصولات دیجیتال و معرفی کارتان در انترنت.',
    contents: 'در این مقاله', takeaways: 'نکات کلیدی', share: 'شریک ساختن مقاله', copy: 'کاپی پیوند', copied: 'پیوند کاپی شد', failed: 'پیوند کاپی نشد',
    contact: 'آغاز یک پروژه', credit: '© ۲۰۲۶ استودیوی دیجیتال نقش. کابل، افغانستان.',
    nav: 'راهنمای یادداشت‌ها', back: 'صفحهٔ نخست استودیو', archive: 'مقاله‌ها', facebook: 'فیسبوک', whatsapp: 'واتس‌اپ',
    title: 'یادداشت‌های نقش | طراحی وب، تکنالوژی و محصولات دیجیتال',
  },
  ps: {
    studio: 'ډیجیټل سټوډیو', home: 'د نقش ډیجیټل سټوډیو کورپاڼه', blog: 'د نقش لیکنې', index: 'ټولې لیکنې', skip: 'اصلي منځپانګې ته ورتګ',
    intro: 'د وېب ډیزاین، ټکنالوژۍ، ډیجیټل محصولاتو او په انټرنېټ کې ستاسو د کار د پېژندنې په اړه د سټوډیو لیکنې.',
    contents: 'په دې لیکنه کې', takeaways: 'مهم ټکي', share: 'دا لیکنه شریکه کړئ', copy: 'لینک کاپي کړئ', copied: 'لینک کاپي شو', failed: 'لینک کاپي نه شو',
    contact: 'پروژه پیل کړئ', credit: '© ۲۰۲۶ نقش ډیجیټل سټوډیو. کابل، افغانستان.',
    nav: 'د لیکنو لارښود', back: 'د سټوډیو کورپاڼه', archive: 'لیکنې', facebook: 'فېسبوک', whatsapp: 'واټس‌اپ',
    title: 'د نقش لیکنې | وېب ډیزاین، ټکنالوژي او ډیجیټل محصولات',
  },
}

const arrow = '<svg class="arrow" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 17 16 4M5 4h11v11"/></svg>'
export const langPrefix = lang => lang === 'en' ? '' : lang + '/'
export const blogRoute = slug => 'blog/' + (slug ? slug + '/' : '')
export const languageLinks = (root, route, lang) => Object.entries(languages).map(([id, tag]) =>
  `<a class="lang-link" data-locale="${id}" href="${root}${langPrefix(id)}${route}" lang="${tag}" hreflang="${tag}" dir="${id === 'en' ? 'ltr' : 'rtl'}"${id === lang ? ' aria-current="page"' : ''}>${languageNames[id]}</a>`).join('')

export function articleEdition(slug, lang) {
  const post = posts.find(item => item.slug === slug)
  if (!post || lang === 'en') return post
  return { ...post, ...(lang === 'ps' ? pashto : dari)[slug] }
}

function byline(post) {
  return `<p class="meta"><span>${post.category}</span><time datetime="${post.publishedAt}">${post.date}</time><span>${post.readTime}</span></p>`
}

function cover(post, root, lazy = false) {
  return `<img class="cover" src="${root}${post.image.slice(1)}" alt="${post.imageAlt}" width="1200" height="630" decoding="async"${lazy ? ' loading="lazy"' : ''}>`
}

function registry(lang, root, t) {
  return `<section class="intro"><h1>${t.blog}</h1><p>${t.intro}</p></section>
    <section class="registry" aria-label="${t.archive}">${posts.map(source => {
      const post = articleEdition(source.slug, lang)
      return `<article class="entry"><div class="thumbnail">${cover(post, root, true)}</div><div class="entry-text"><p class="kicker">${post.category}</p>
        <h2><a href="./${post.slug}/">${post.title}</a></h2><p>${post.excerpt}</p></div>
        <div class="entry-meta"><time datetime="${post.publishedAt}">${post.date}</time><span>${post.readTime}</span>${arrow}</div></article>`
    }).join('')}</section>`
}

function story(post, lang, root, t) {
  const url = 'https://naqsh.dev/' + langPrefix(lang) + blogRoute(post.slug)
  return `<article><header class="story-head"><div>${byline(post)}<h1>${post.title}</h1><p class="deck">${post.excerpt}</p></div>
    <figure>${cover(post, root)}${post.imageCaption && !post.hideImageCaption ? `<figcaption>${post.imageCaption}</figcaption>` : ''}</figure></header>
    <div class="story-detail"><nav class="contents" aria-label="${t.contents}"><h2 class="kicker">${t.contents}</h2><ol>${post.content.map((block,i) => `<li><a href="#section-${i+1}">${block.heading}</a></li>`).join('')}</ol></nav>
    <div class="reading">${post.takeaways?.length ? `<aside class="takeaways" aria-labelledby="takeaways-title"><h2 id="takeaways-title">${t.takeaways}</h2><ul>${post.takeaways.map(item=>`<li>${item}</li>`).join('')}</ul></aside>` : ''}${post.content.map((block,i) => `<section id="section-${i+1}"><h2>${block.heading}</h2>${block.body.split('\n\n').map(paragraph=>`<p>${paragraph}</p>`).join('')}</section>`).join('')}
    <div class="share"><h2 class="kicker">${t.share}</h2><div>
      <a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}" target="_blank" rel="noreferrer">${t.facebook}</a>
      <a href="https://wa.me/?text=${encodeURIComponent(post.title+' — '+url)}" target="_blank" rel="noreferrer">${t.whatsapp}</a>
      <button type="button" id="copyLink" data-copy="${t.copy}" data-copied="${t.copied}" data-failed="${t.failed}" hidden>${t.copy}</button>
      <span role="status" class="sr-only" id="copyStatus"></span></div></div></div></div></article>`
}

export function renderBlog(slug, lang, root = slug ? '../../' : '../') {
  const t = ui[lang], prefix = root + langPrefix(lang), post = articleEdition(slug, lang)
  return `<div class="sheet"><a class="skip" href="#main">${t.skip}</a>
    <header class="mast"><a class="brand" href="${prefix || './'}" aria-label="${t.home}"><img src="${root}studio/naqsh-wordmark.png" width="480" height="148" alt=""><span>${t.studio}</span></a>
    <nav class="nav" aria-label="${t.nav}"><a href="${slug ? prefix + 'blog/' : prefix}">${slug ? t.index : t.back}</a>
    ${languageLinks(root, blogRoute(slug), lang)}${themeControl(lang)}</nav></header>
    <main tabindex="-1" id="main">${post ? story(post, lang, root, t) : registry(lang, root, t)}</main>
    <footer><p>${t.credit}</p><a href="${prefix}contact/">${t.contact}${arrow}</a></footer></div>`
}

export function editionMetadata(slug, lang) {
  const t = ui[lang], post = articleEdition(slug, lang)
  return { title: post ? post.title + ' | ' + t.blog : t.title, description: post?.excerpt || t.intro, imageAlt: post?.imageAlt || t.home }
}
