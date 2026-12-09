import { inferLanguage } from '~/locale.js';
import { projects, pageLocale } from './content';

const oldSections: Record<string, string> = {
  work: 'portfolio/',
  archive: 'portfolio/',
  products: 'products/',
  services: 'services/',
  process: 'about/',
  about: 'about/',
  contact: 'contact/',
  'ai-studio': 'products/#ai-studio',
  top: '',
};

// Resolve links shared by earlier editions. Explicit language URLs take precedence.
export function resolveEntry() {
  const url = new URL(location.href);
  const requested = url.searchParams.get('lang');
  const explicit = requested && ['en', 'fa', 'ps'].includes(requested) ? requested : null;
  const home = ['/', '/fa/', '/ps/'].includes(url.pathname);
  if (!home && !explicit) return;
  let saved = '';
  try {
    if (explicit) localStorage.setItem('naqsh-language', explicit);
    saved = localStorage.getItem('naqsh-language') || '';
  } catch {
    /* Links still work when storage is disabled. */
  }
  const locale =
    explicit ||
    (url.pathname === '/'
      ? inferLanguage({
          saved,
          preferences: Array.from(navigator.languages),
          timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        })
      : pageLocale(url.pathname));
  const prefix = locale === 'en' ? '/' : '/' + locale + '/';
  let route = url.pathname.replace(/^\/(?:(?:fa|ps)\/)?/, '');
  let hash = url.hash;
  if (home) {
    const key = hash.slice(1);
    const project = url.searchParams.get('project') || (key.startsWith('work/') ? key.slice(5) : '');
    const id = project === 'akhtari' ? 'daycare' : project;
    if (project && (projects.some((p) => p.id === id) || id === 'journal')) {
      route = 'portfolio/';
      hash = id === 'journal' ? '' : '#' + id;
    } else if (Object.hasOwn(oldSections, key) || key.startsWith('services/')) {
      const dest = oldSections[key] ?? 'services/';
      [route, hash = ''] = dest.split('#');
      if (hash) hash = '#' + hash;
    }
  }
  url.searchParams.delete('lang');
  url.searchParams.delete('project');
  url.pathname = prefix + route;
  url.hash = hash;
  if (url.href !== location.href) location.replace(url);
}
