import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import { publishingRoutes } from '../scripts/publishing.js';

test('postbuild adds all localized publications without duplicates or retired URLs', () => {
  const sitemap = readFileSync('dist/sitemap-0.xml', 'utf8');
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
  assert.equal(urls.length, new Set(urls).size);
  for (const route of publishingRoutes.flatMap((route) => Object.values(route))) {
    assert.ok(urls.includes('https://naqsh.dev/' + route), route);
  }
  assert.ok(!urls.some((url) => url.includes('?') || url.includes('#') || /\/work\//.test(url)));
});
