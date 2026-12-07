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
    assert.equal(publishingRoutes.length, 6)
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
