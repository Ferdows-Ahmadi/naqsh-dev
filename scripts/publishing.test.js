import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { publishingRoutes, renderPublishingPages } from './publishing.js'

test('publishing generates crawlable, reciprocal English, Dari and Pashto editions', async () => {
  const build = await mkdtemp(join(tmpdir(), 'naqsh-publishing-'))
  try {
    await renderPublishingPages(build)
    assert.equal(publishingRoutes.length, 7)
    const locales = { en: 'en', fa: 'fa-AF', ps: 'ps-AF' }
    const origins = 'https://naqsh.dev/'
    for (const route of publishingRoutes) {
      for (const [lang, path] of Object.entries(route)) {
        const html = await readFile(join(build, path, path.endsWith('/') ? 'index.html' : ''), 'utf8')
        assert.ok(html.includes(`<html lang="${locales[lang]}" dir="${lang === 'en' ? 'ltr' : 'rtl'}"`))
        assert.ok(html.includes(`rel="canonical" href="${origins + path}"`))
        assert.ok(html.includes(`rel="alternate" hreflang="x-default" href="${origins + route.en}"`))
        assert.match(html, /<h1>.+<\/h1>/)
        for (const [id, edition] of Object.entries(route)) {
          assert.ok(html.includes(`rel="alternate" hreflang="${locales[id]}" href="${origins + edition}"`))
        }
      }
    }
    const policy = await readFile(join(build, 'ps/privacy.html'), 'utf8')
    assert.ok(policy.includes('د ژبې او بڼې خوښونې'))
    assert.ok(policy.includes('د محرمیت تګلاره'))
    assert.match(await readFile(join(build, 'ps/404.html'), 'utf8'), /name="robots" content="noindex"/)
  } finally {
    await rm(build, { recursive: true, force: true })
  }
})

test('legacy publishing links preserve the destination, query, anchor and user language', async () => {
  const { runInNewContext } = await import('node:vm')
  const source = await readFile(new URL('../public/studio/documents.js', import.meta.url), 'utf8')
  const links = ['en', 'fa', 'ps'].map(id => ({
    dataset: { locale: id },
    href: `https://example.test/naqsh-dev/${id === 'en' ? '' : id + '/'}blog/article/`,
  }))
  const location = {
    href: 'https://example.test/naqsh-dev/blog/article/?lang=ps&campaign=one#section-2',
    replace(url) { this.destination = url.href },
  }
  const document = {
    documentElement: { dataset: { publishingLang: 'en' }, hasAttribute() { return false } },
    addEventListener(event, handler) { assert.equal(event, 'DOMContentLoaded'); handler() },
    querySelectorAll() { return links },
  }
  const storage = new Map([['naqsh-theme', 'dark']])
  const localStorage = { getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value) }
  runInNewContext(source, { document, URL, location, localStorage })
  assert.equal(location.destination, 'https://example.test/naqsh-dev/ps/blog/article/?campaign=one#section-2')
  assert.equal(storage.get('naqsh-language'), 'ps')
  assert.equal(document.documentElement.dataset.theme, 'dark')
})

test('new original checklist has correctly dated and localized editions with source links', async () => {
  const { articleEdition } = await import('../public/blog/blog.js')
  const slug = 'before-you-build-a-custom-business-app'
  const build = await mkdtemp(join(tmpdir(), 'naqsh-editorial-'))
  const sourceLinks = [
    'https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works',
    'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html',
    'https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service',
  ]
  const dates = { en:'December 30, 2026', fa:'۳۰ دسمبر ۲۰۲۶', ps:'د ۲۰۲۶ د ډسمبر ۳۰مه' }
  try {
    await renderPublishingPages(build)
    for (const [lang,date] of Object.entries(dates)) {
      const prefix = lang === 'en' ? '' : lang + '/'
      const article = articleEdition(slug, lang)
      const html = await readFile(join(build,prefix,'blog',slug,'index.html'),'utf8')
      const archive = await readFile(join(build,prefix,'blog','index.html'),'utf8')
      assert.equal(article.content.length,6)
      assert.equal(article.publishedAt,'2026-12-30')
      assert.equal(article.date,date)
      assert.ok(html.includes('<time datetime="2026-12-30">' + date + '</time>'))
      assert.ok(archive.includes('<time datetime="2026-12-30">' + date + '</time>'))
      assert.ok(html.includes('"datePublished":"2026-12-30"'))
      assert.ok(html.includes('custom-app-planning-editorial.jpg'))
      assert.ok(html.includes('class="takeaways"'))
      assert.equal(article.takeaways.length,5)
      assert.ok(!html.includes('<figcaption>'))
      assert.equal(article.hideImageCaption, true)
      assert.ok(article.imageCaption)
      assert.ok(article.imageAlt)
      assert.ok(article.content.every(block => block.body.includes('\n\n')))
      assert.ok(html.includes('property="og:image" content="https://naqsh.dev/images/blog/custom-app-planning-editorial.jpg"'))
      assert.ok(html.includes('href="/' + prefix + 'contact/"'))
      for (const source of sourceLinks) assert.ok(html.includes('href="' + source + '"'))
      if (lang !== 'en') {
        assert.match(article.title, /[\u0600-\u06ff]/)
        assert.ok(!html.includes('Start with the work, not the app'))
        assert.match(html, /<bdi dir="ltr">OWASP<\/bdi>/)
      }
      assert.ok(archive.indexOf(slug) < archive.indexOf('why-every-student-developer-needs-a-portfolio'))
      const previous = await readFile(join(build,prefix,'blog','why-every-student-developer-needs-a-portfolio','index.html'),'utf8')
      assert.ok(previous.includes('"datePublished":"2026-05-14"'))
    }
  } finally {
    await rm(build,{ recursive:true, force:true })
  }
})
