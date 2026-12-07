import assert from 'node:assert/strict'
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, before, test } from 'node:test'
import { build } from 'vite'
import { inferLanguage, languages as locales, languageTag, direction } from '../src/locale.js'
import { contact, projectLinks } from '../src/content.js'
import { legacyAnchor, legacyRoute, localizeLinks, offerings, routes } from '../src/routes.js'

const projects = ['futsal', 'darmalton', 'tickjot', 'zhandark', 'gold', 'journal', 'akhtari']
const mount = new URL('https://example.test/naqsh-dev/')
const domain = new URL('https://naqsh.dev/')
const release = mkdtempSync(join(tmpdir(), 'naqsh-pages-test-'))

before(async () => {
  await build({ logLevel: 'silent', build: { outDir: release, emptyOutDir: false } })
})
after(() => rmSync(release, { recursive: true, force: true }))

function pathFor(route, lang) {
  const edition = lang === 'en' ? '' : lang + '/'
  return route === 'home' ? edition : edition + route + '/'
}

function htmlFor(route, lang) {
  return readFileSync(join(release, pathFor(route, lang), 'index.html'), 'utf8')
}

function targets(html, route, lang) {
  const pageURL = new URL(pathFor(route, lang), mount)
  return [...html.matchAll(/href="([^"]+)"/g)].map(([, href]) => new URL(href, pageURL).href)
}

for (const lang of locales) {
  const address = (route, query = '') => new URL(pathFor(route, lang) + query, mount).href

  test(`${lang} homepage presents four selectable layers, selected work and customer actions`, () => {
    const home = htmlFor('home', lang)
    const layers = [...home.matchAll(/<button\b[^>]*data-arch-part="([^"]+)"/g)].map(match => match[1])
    assert.deepEqual(layers, ['interface', 'logic', 'infrastructure', 'data'])
    assert.match(home, /<button[^>]*class="arch-mode"/)
    const links = targets(home, 'home', lang)
    for (const key of ['contact', 'work', 'work/futsal', 'work/darmalton', 'work/tickjot']) {
      assert.ok(links.includes(address(key)), key)
    }
    for (const id of offerings) assert.ok(links.includes(address('services/' + id)), id)
  })

  test(`${lang} project index retains seven case pages, their interface figures and published product URLs`, () => {
    const links = targets(htmlFor('work', lang), 'work', lang)
    for (const id of projects) {
      const route = 'work/' + id
      assert.ok(links.includes(address(route)), route)
      const html = htmlFor(route, lang)
      assert.match(html, /<h1>.+?<\/h1>/)
      const caseLinks = targets(html, route, lang)
      if (Object.hasOwn(projectLinks, id)) {
        assert.ok(caseLinks.includes(projectLinks[id]), id)
        assert.match(html, /<figure[^>]*class="portfolio-figure/, id)
      }
      assert.ok(caseLinks.includes(address('contact')), route)
    }
  })

  test(`${lang} service pages preselect a valid project type and the inquiry retains direct contact channels`, () => {
    assert.equal(offerings.length, 5)
    const inquiry = htmlFor('contact', lang)
    const select = inquiry.match(/<select[^>]*name="type"[^>]*>(.*?)<\/select>/s)[1]
    const options = [...select.matchAll(/<option value="([^"]*)"/g)].map(match => match[1])
    assert.deepEqual(options, ['', ...offerings])
    for (const id of offerings) {
      const route = 'services/' + id
      assert.ok(targets(htmlFor(route, lang), route, lang).includes(address('contact', '?service=' + id)), route)
    }
    const contactLinks = targets(inquiry, 'contact', lang)
    for (const url of ['mailto:' + contact.email, contact.whatsapp, contact.instagram, contact.facebook]) {
      assert.ok(contactLinks.includes(url), url)
    }
  })

  test(`${lang} static pages have distinct metadata, language alternatives, social assets and valid nested paths`, () => {
    const titles = new Set()
    const descriptions = new Set()
    const tag = languageTag(lang)
    for (const route of routes) {
      const path = pathFor(route, lang)
      const canonical = new URL(path, domain).href
      const html = htmlFor(route, lang)
      assert.ok(html.includes(`<html lang="${tag}" dir="${direction(lang)}">`), path)
      assert.equal([...html.matchAll(/<h1(?:>| )/g)].length, 1, path)
      assert.ok(html.includes(`rel="canonical" href="${canonical}"`), path)
      assert.ok(html.includes(`property="og:url" content="${canonical}"`), path)
      const links=targets(html,route,lang)
      for(const otherLanguage of locales)assert.ok(links.includes(new URL(pathFor(route,otherLanguage),mount).href))
      for (const locale of locales) {
        assert.ok(html.includes(`hreflang="${languageTag(locale)}" href="${new URL(pathFor(route, locale), domain)}"`), path)
      }
      titles.add(html.match(/<title>([^<]+)<\/title>/)[1])
      descriptions.add(html.match(/name="description" content="([^"]+)"/)[1])
      const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1])
      assert.ok(schema['@graph'].some(node => node.url === canonical && node.inLanguage === tag), path)
      const socialImage = new URL(html.match(/property="og:image" content="([^"]+)"/)[1])
      assert.equal(socialImage.origin, domain.origin)
      assert.ok(existsSync(join(release, socialImage.pathname)), socialImage.pathname)
      for (const [, target] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
        const resolved = new URL(target, address(route))
        if (resolved.origin !== mount.origin) continue
        assert.ok(resolved.pathname.startsWith(mount.pathname), target)
        const file = resolved.pathname.slice(mount.pathname.length)
        assert.ok(existsSync(join(release, file, resolved.pathname.endsWith('/') ? 'index.html' : '')), target)
      }
    }
    assert.equal(titles.size, routes.length)
    assert.equal(descriptions.size, routes.length)
  })
}

test('legacy project and capability routes identify the destination and retain relevant fragments and queries', () => {
  assert.equal(legacyRoute('#archive'), 'work')
  assert.equal(legacyRoute('#process'), 'about')
  assert.equal(legacyRoute('#services/ai'), 'services/ai-automation')
  for (const id of projects) assert.equal(legacyRoute('work/' + id), 'work/' + id)
  for (const id of ['design', 'data', 'cloud']) {
    const hash = '#services/' + id
    assert.equal(legacyRoute(hash), 'services')
    assert.equal(legacyAnchor(hash), '#discipline-' + id)
    for (const lang of locales) assert.ok(htmlFor('services', lang).includes(`id="discipline-${id}"`))
  }
  assert.equal(legacyRoute('#main'), null)
  assert.equal(legacyRoute('#nonexistent'), null)
  assert.equal(localizeLinks('<a href="#contact?service=web-mobile">', 'work/futsal', 'fa'),
    '<a href="../../../fa/contact/?service=web-mobile">')
})

test('the Pages build publishes the studio and established public destinations on the custom domain', () => {
  assert.equal(readFileSync(join(release, 'CNAME'), 'utf8').trim(), domain.hostname)
  const sitemap = readFileSync(join(release, 'sitemap.xml'), 'utf8')
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1])
  assert.equal(new Set(urls).size, urls.length)
  for (const route of routes) {
    for (const lang of locales) assert.ok(urls.includes(new URL(pathFor(route, lang), domain).href))
  }
  for (const path of ['blog/', 'fa/blog/', 'ps/blog/', 'privacy.html', 'fa/privacy.html','ps/privacy.html','terms.html', 'fa/terms.html','ps/terms.html','code-rush/', 'zhandarkdaily/']) {
    assert.ok(urls.includes(new URL(path, domain).href), path)
  }
})


test('locale precedence, cross-border preferences and VPN-independent Kabul signal',()=>{
  assert.equal(inferLanguage({saved:'en',preferences:['ps-AF'],timeZone:'Asia/Kabul'}),'en')
  assert.equal(inferLanguage({preferences:['en-GB'],timeZone:'Asia/Kabul'}),'fa')
  assert.equal(inferLanguage({preferences:['en-GB','ps-AF'],timeZone:'Asia/Kabul'}),'ps')
  assert.equal(inferLanguage({preferences:['ps-PK'],timeZone:'Europe/London'}),'ps')
  assert.equal(inferLanguage({preferences:['prs-AF'],timeZone:'America/New_York'}),'fa')
  assert.equal(inferLanguage({preferences:['en-US','fa-IR'],timeZone:'America/New_York'}),'en')
  assert.equal(inferLanguage({saved:'fr',preferences:['de-DE'],timeZone:'Europe/Berlin'}),'en')
  assert.equal(inferLanguage(),'en')
})

test('AI division keeps development status separate from the available engineering service',()=>{
  for(const lang of locales){
    const html=htmlFor('ai-studio',lang)
    assert.ok(html.includes('https://ai.naqsh.dev/'))
    assert.ok(targets(html,'ai-studio',lang).includes(new URL(pathFor('services/ai-automation',lang),mount).href))
    assert.equal((html.match(/class="status-dot"/g)||[]).length,2)
  }
})
