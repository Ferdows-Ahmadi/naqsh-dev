import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { publishingRoutes, renderPublishingPages } from './publishing.js';

await renderPublishingPages('dist');
// Publications are emitted after Astro's sitemap integration runs.
const sitemapPath = 'dist/sitemap-0.xml';
const sitemap = await readFile(sitemapPath, 'utf8');
const pages = publishingRoutes.flatMap((route) => Object.values(route));
const extra = pages
  .map((route) => 'https://naqsh.dev/' + route)
  .filter((url) => !sitemap.includes('<loc>' + url + '</loc>'));
await writeFile(
  sitemapPath,
  sitemap.replace('</urlset>', extra.map((url) => '<url><loc>' + url + '</loc></url>').join('') + '</urlset>')
);
const destinations = {
  work: 'portfolio/',
  'ai-studio': 'products/#ai-studio',
  ...Object.fromEntries(
    ['futsal', 'darmalton', 'tickjot', 'gold', 'zhandark', 'journal', 'akhtari'].map((id) => [
      'work/' + id,
      'portfolio/#' + ({ akhtari: 'daycare', journal: '' }[id] ?? id),
    ])
  ),
  ...Object.fromEntries(
    ['mvp-development', 'business-software', 'ai-automation', 'web-mobile', 'engineering-partnerships'].map((id) => [
      'services/' + id,
      'services/',
    ])
  ),
  ...Object.fromEntries(['startups', 'agency-partners', 'organizations'].map((id) => ['for/' + id, 'services/'])),
};
for (const prefix of ['', 'fa/', 'ps/']) {
  for (const [old, target] of Object.entries(destinations)) {
    const href = '/' + prefix + target.replace(/#$/, '');
    const directory = join('dist', prefix, old);
    await mkdir(directory, { recursive: true });
    const label = prefix === 'ps/' ? 'نوې پاڼې ته لاړ شئ' : prefix ? 'رفتن به صفحهٔ جدید' : 'Continue to the new page';
    await writeFile(
      join(directory, 'index.html'),
      `<!doctype html><html lang="${prefix === 'ps/' ? 'ps-AF' : prefix ? 'fa-AF' : 'en'}" dir="${prefix ? 'rtl' : 'ltr'}"><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${href}"><link rel="canonical" href="https://naqsh.dev${href}"><title>${label}</title><a href="${href}">${label}</a></html>`
    );
  }
}
