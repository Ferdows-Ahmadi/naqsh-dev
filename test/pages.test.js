import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { copy, contact, projectLinks } from '../src/content.js'
import { page } from '../src/view.js'

for (const lang of ['en', 'fa']) {
  const render = route => page(lang, route)

  test(`${lang} home has four selectable layers and a working destination for every drawing link`, () => {
    const home = render('home')
    assert.equal((home.match(/class="arch-key arch-part"/g) || []).length, 4)
    assert.equal((home.match(/class="project-link"/g) || []).length, 3)
    assert.equal((home.match(/class="capability-link"/g) || []).length, 5)
    for (const [, route] of home.matchAll(/href="#((?:work|services)\/[^"]+)"/g)) {
      assert.match(render(route), /<h1>/)
      if (route.startsWith('services/')) assert.equal((render(route).match(/name="capability" open/g) || []).length, 1)
    }
  })

  test(`${lang} directory preserves the original seven entries, case images and product destinations`, () => {
    const index = render('work')
    for (const project of copy[lang].projects) {
      const route = 'work/' + project.id
      assert.ok(index.includes('href="#' + route + '"'))
      const sheet = render(route)
      assert.match(sheet, /class="dt dt-case"/)
      if (projectLinks[project.id]) assert.ok(sheet.includes('href="' + projectLinks[project.id] + '"'))
      for (const [, asset] of sheet.matchAll(/src="\.\/(studio\/[^"]+)"/g)) {
        assert.ok(existsSync(new URL('../public/' + asset, import.meta.url)), asset)
      }
    }
  })

  test(`${lang} contact sheet retains every original channel and links to the other edition`, () => {
    const html = render('contact')
    for (const value of Object.values(contact)) assert.ok(html.includes(value))
    assert.ok(html.includes(lang === 'en' ? '?lang=fa#contact' : './#contact'))
  })
}

test('the established GitHub Pages custom domain is present', () => {
  assert.equal(readFileSync(new URL('../public/CNAME', import.meta.url), 'utf8').trim(), 'naqsh.dev')
})
