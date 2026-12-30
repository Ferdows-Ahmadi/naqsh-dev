import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { posts } from '../public/blog/posts.js';
import { articleEdition } from '../public/blog/blog.js';

test('home pages link the newest real publication in the selected language and share its editorial cover', () => {
  const latest = [...posts].sort((a,b) => b.publishedAt.localeCompare(a.publishedAt))[0];
  for (const lang of ['en', 'fa', 'ps']) {
    const prefix = lang === 'en' ? '' : lang + '/';
    const home = readFileSync('dist/' + prefix + 'index.html', 'utf8');
    const article = articleEdition(latest.slug, lang);
    const path = prefix + 'blog/' + latest.slug + '/';
    assert.ok(home.includes('id="latest-insight-title"'));
    assert.ok(home.includes('href="/' + path + '"'));
    assert.ok(home.includes(article.title));
    assert.ok(home.includes('src="' + article.image + '"'));
    assert.ok(existsSync('dist/' + path + 'index.html'));
    assert.ok(existsSync('dist' + article.image));
  }
});
