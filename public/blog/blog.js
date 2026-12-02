import { posts } from './posts.js'
import { translations } from './dari.js'

const ui = {
  en: {
    studio: 'Digital Studio', home: 'Naqsh Digital Studio home', blog: 'Naqsh Blog', index: 'Blog index', skip: 'Skip to content',
    intro: 'Thoughts on web design, technology, digital products, and building online presence.', read: 'Read article',
    contents: 'In this article', share: 'Share this article', copy: 'Copy link', copied: 'Link copied', failed: 'Copy failed',
    contact: 'Start a project', credit: '© 2026 Naqsh Digital Studio. Crafted in Kabul, Afghanistan.',
    nav: 'Blog navigation', back: 'Studio home', archive: 'Articles', title: 'Naqsh Blog | Web Design, Technology & Digital Products',
  },
  fa: {
    studio: 'استودیوی دیجیتال', home: 'صفحهٔ نخست استودیوی دیجیتال نقش', blog: 'وبلاگ نقش', index: 'فهرست وبلاگ', skip: 'رفتن به محتوای اصلی',
    intro: 'یادداشت‌های استودیو دربارهٔ طراحی وب، تکنالوژی، محصولات دیجیتال و معرفی کارتان در انترنت.', read: 'خواندن مقاله',
    contents: 'در این مقاله', share: 'شریک ساختن مقاله', copy: 'کاپی پیوند', copied: 'پیوند کاپی شد', failed: 'پیوند کاپی نشد',
    contact: 'آغاز یک پروژه', credit: '© ۲۰۲۶ استودیوی دیجیتال نقش. ساخته‌شده در کابل، افغانستان.',
    nav: 'راهنمای وبلاگ', back: 'صفحهٔ نخست استودیو', archive: 'مقاله‌ها', title: 'وبلاگ نقش | طراحی وب، تکنالوژی و محصولات دیجیتال',
  },
}

const arrow = '<svg class="arrow" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 17 16 4M5 4h11v11"/></svg>'

function articleUrl(post, lang) {
  return 'https://naqsh.dev/blog/' + post.slug + '/' + (lang === 'fa' ? '?lang=fa' : '')
}

export function articleEdition(slug, lang) {
  const post = posts.find(item => item.slug === slug)
  if (!post || lang === 'en') return post
  return { ...post, ...translations[slug], date: '۱۴ می ۲۰۲۶' }
}

function byline(post) {
  return `<p class="meta"><span>${post.category}</span><time datetime="2026-05-14">${post.date}</time><span>${post.readTime}</span></p>`
}

function cover(post, sitePath, lazy = false) {
  return `<img class="cover" src="${sitePath}${post.image.slice(1)}" alt="${post.imageAlt}" width="1200" height="630" decoding="async"${lazy ? ' loading="lazy"' : ''}>`
}

function registry(lang, sitePath, query, t) {
  return `<section class="intro"><h1>${t.blog}</h1><p>${t.intro}</p></section>
    <section class="registry" aria-label="${t.archive}">${posts.map(source => {
      const post = articleEdition(source.slug, lang)
      return `<article class="entry"><div class="thumbnail">${cover(post, sitePath, true)}</div><div class="entry-text"><p class="kicker">${post.category}</p>
        <h2><a href="./${post.slug}/${query}">${post.title}</a></h2><p>${post.excerpt}</p></div>
        <div class="entry-meta"><time datetime="2026-05-14">${post.date}</time><span>${post.readTime}</span>${arrow}</div></article>`
    }).join('')}</section>`
}

function story(post, lang, sitePath, t) {
  const url = articleUrl(post, lang)
  return `<article><header class="story-head"><div>${byline(post)}<h1>${post.title}</h1><p class="deck">${post.excerpt}</p></div>
    <figure>${cover(post, sitePath)}</figure></header>
    <div class="story-detail"><nav class="contents" aria-label="${t.contents}"><h2 class="kicker">${t.contents}</h2><ol>${post.content.map((block,i) => `<li><a href="#section-${i+1}">${block.heading}</a></li>`).join('')}</ol></nav>
    <div class="reading">${post.content.map((block,i) => `<section id="section-${i+1}"><h2>${block.heading}</h2><p>${block.body}</p></section>`).join('')}
    <div class="share"><h2 class="kicker">${t.share}</h2><div>
      <a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}" target="_blank" rel="noreferrer">${lang === 'fa' ? 'فیسبوک' : 'Facebook'}</a>
      <a href="https://wa.me/?text=${encodeURIComponent(post.title+' — '+url)}" target="_blank" rel="noreferrer">${lang === 'fa' ? 'واتس‌اپ' : 'WhatsApp'}</a>
      <button type="button" id="copyLink" data-copy="${t.copy}" data-copied="${t.copied}" data-failed="${t.failed}" hidden>${t.copy}</button>
      <span role="status" class="sr-only" id="copyStatus"></span></div></div></div></div></article>`
}

export function renderBlog(slug, lang) {
  const t = ui[lang], sitePath = slug ? '../../' : '../', blogPath = slug ? '../' : './'
  const otherLang = lang === 'en' ? 'fa-AF' : 'en', languageLink = lang === 'en' ? '?lang=fa' : './'
  const query = lang === 'fa' ? '?lang=fa' : ''
  const post = articleEdition(slug, lang)
  return `<div class="sheet"><a class="skip" href="#main">${t.skip}</a>
    <header class="mast"><a class="brand" href="${sitePath}${query}" aria-label="${t.home}"><img src="${sitePath}studio/wordmark.png" width="560" height="167" alt="Naqsh"><span>${t.studio}</span></a>
    <nav class="nav" aria-label="${t.nav}"><a href="${slug ? blogPath + query : sitePath + query}">${slug ? t.index : t.back}</a>
    <a class="lang-link" href="${languageLink}" lang="${otherLang}" hreflang="${otherLang}">${otherLang === 'en' ? 'English' : 'دری'}</a></nav></header>
    <main tabindex="-1" id="main">${post ? story(post, lang, sitePath, t) : registry(lang, sitePath, query, t)}</main>
    <footer><p>${t.credit}</p><a href="${sitePath}${query}#contact">${t.contact}${arrow}</a></footer></div>`
}

export function editionMetadata(slug, lang) {
  const t = ui[lang], post = articleEdition(slug, lang)
  return { title: post ? post.title + ' | ' + t.blog : t.title, description: post?.excerpt || t.intro }
}
