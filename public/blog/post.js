import { editionMetadata, renderBlog } from './blog.js'

const lang = new URLSearchParams(location.search).get('lang') === 'fa' ? 'fa' : 'en'
const slug = document.body.dataset.slug
if (lang === 'fa') {
  document.documentElement.lang = 'fa-AF'
  document.documentElement.dir = 'rtl'
  document.body.innerHTML = renderBlog(slug, lang)
  const meta = editionMetadata(slug, lang)
  document.title = meta.title
  for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
    document.querySelector(selector).content = meta.description
  }
  for (const selector of ['meta[property="og:title"]','meta[name="twitter:title"]']) document.querySelector(selector).content = meta.title
  const canonical = document.querySelector('link[rel="canonical"]')
  canonical.href = document.querySelector('link[hreflang="fa-AF"]').href
  document.querySelector('meta[property="og:url"]').content = canonical.href
}

const copy = document.getElementById('copyLink')
if (copy && navigator.clipboard) {
  copy.hidden = false
  const status = document.getElementById('copyStatus')
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(location.href)
      status.textContent = copy.dataset.copied
    } catch {
      status.textContent = copy.dataset.failed
    }
    copy.textContent = status.textContent
    window.setTimeout(() => { copy.textContent = copy.dataset.copy }, 1600)
  })
}
