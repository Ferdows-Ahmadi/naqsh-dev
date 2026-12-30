import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';

const root = path.resolve('dist');
const site = new URL('https://naqsh.dev');
const pages = ['', 'services/', 'products/', 'portfolio/', 'about/', 'team/', 'careers/', 'contact/'];
const products = ['futsal', 'darmalton', 'tickjot', 'bazar', 'naftyar', 'ai-studio'];
const portfolioOnly = ['gold', 'school', 'zhandark', 'kabul', 'daycare'];
const projects = [...products, ...portfolioOnly];
const statuses = {
  en: ['In development', 'Preparing for launch', 'Awaiting publication', 'Research preview'],
  fa: ['در حال توسعه', 'در حال آماده‌سازی برای عرضه', 'در انتظار نشر', 'نسخهٔ پژوهشی'],
  ps: ['د پراختیا په حال کې', 'خپرېدو ته چمتو کېږي', 'خپرېدو ته منتظر', 'څېړنیزه مخکتنه'],
};

function output(url) {
  const target = path.join(root, decodeURIComponent(url.pathname));
  return existsSync(target) && statSync(target).isDirectory() ? path.join(target, 'index.html') : target;
}

for (const lang of ['en', 'fa', 'ps']) {
  const prefix = lang === 'en' ? '/' : '/' + lang + '/';
  for (const page of pages) {
    test(prefix + page + ' renders a localized document with working destinations', () => {
      const url = new URL(prefix + page, site);
      const html = readFileSync(output(url), 'utf8');
      assert.match(html, new RegExp('lang="' + (lang === 'en' ? 'en' : lang + '-AF') + '"'));
      assert.match(html, new RegExp('dir="' + (lang === 'en' ? 'ltr' : 'rtl') + '"'));
      assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
      for (const code of ['en', 'fa-AF', 'ps-AF']) assert.ok(html.includes('hreflang="' + code + '"'));
      assert.ok(html.includes('/studio/naqsh-wordmark-dark.png'));
      if (lang === 'en' && !page)
        assert.ok(
          html.includes(
            'We bring technology, engineering and creativity together to build innovative digital products, intelligent systems and meaningful experiences.'
          )
        );
      assert.ok(html.includes('rel="canonical"'));
      assert.ok(html.includes('property="og:image"'));
      assert.ok(!html.includes('Get template'));
      for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
        const target = new URL(match[1].replaceAll('&amp;', '&'), url);
        if (target.origin !== site.origin) continue;
        const file = output(target);
        assert.ok(existsSync(file), target.href);
        if (target.hash && file.endsWith('.html')) {
          const destination = readFileSync(file, 'utf8');
          assert.ok(destination.includes('id="' + decodeURIComponent(target.hash.slice(1)) + '"'), target.href);
        }
      }
    });
  }
  test(lang + ' homepage links all six studio products without implying availability', () => {
    const html = readFileSync(output(new URL(prefix, site)), 'utf8');
    for (const id of products) assert.ok(html.includes('href="' + prefix + 'portfolio/#' + id + '"'), id);
    for (const id of ['bazar', 'naftyar', 'ai-studio']) assert.ok(html.includes('id="' + id + '"'), id);
    assert.ok(html.includes('href="' + prefix + 'products/"'));
    for (const retired of ['https://futsal.naqsh.dev/', 'https://darmalton.com/', 'https://tickjot.com/'])
      assert.ok(!html.includes(retired), retired);
  });
  test(lang + ' product catalog distinguishes six verified products from selected and client work', () => {
    const html = readFileSync(output(new URL(prefix + 'products/', site)), 'utf8');
    for (const id of products) assert.ok(html.includes('id="' + id + '"'), id);
    for (const id of portfolioOnly) assert.ok(!html.includes('id="' + id + '"'), id);
    for (const status of statuses[lang]) assert.ok(html.includes(status), status);
    for (const retired of ['https://futsal.naqsh.dev/', 'https://darmalton.com/', 'https://tickjot.com/'])
      assert.ok(!html.includes(retired), retired);
    assert.ok(html.includes('href="https://ai.naqsh.dev/"'));
    assert.equal((html.match(/id="ai-studio"/g) || []).length, 1);
    assert.ok(!html.includes('github.com/Ferdows-Ahmadi/'));
  });
  test(lang + ' portfolio and contact use verified assets and channels', () => {
    const html = readFileSync(output(new URL(prefix + 'portfolio/', site)), 'utf8');
    for (const id of projects) assert.ok(html.includes('id="' + id + '"'), id);
    const contact = readFileSync(output(new URL(prefix + 'contact/', site)), 'utf8');
    assert.ok(contact.includes('mailto:hello@naqsh.dev'));
    assert.ok(contact.includes('https://wa.me/93749290370'));
    assert.ok(contact.includes('class="iq-review"'));
  });
}
test('custom domain, sitemap and retained publications ship with the release', () => {
  assert.equal(readFileSync(path.join(root, 'CNAME'), 'utf8').trim(), 'naqsh.dev');
  for (const name of [
    'sitemap-index.xml',
    'sitemap-0.xml',
    '404.html',
    'fa/privacy.html',
    'blog/index.html',
    'ps/index.html',
    'code-rush/index.html',
    'fa/work/futsal/index.html',
  ])
    assert.ok(existsSync(path.join(root, name)), name);
  assert.match(readFileSync(path.join(root, 'robots.txt'), 'utf8'), /https:\/\/naqsh\.dev\/sitemap-index\.xml/);
});
