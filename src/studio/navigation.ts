import { labels, link, localized, channels, type Page, type Locale, type Pair } from './content';

export function navigation(lang: Locale, page: Page) {
  const t = (p: Pair) => localized(p, lang);
  const to = (p: Page) => ({ text: t(labels[p]), href: link(p, lang) });
  const other = lang === 'en' ? 'fa' : 'en';
  const section = t(['Studio', 'استودیو']);
  const language = {
    text: other === 'fa' ? 'دری' : 'English',
    href: link(page, other),
    hreflang: other === 'fa' ? 'fa-AF' : 'en',
  };
  return {
    header: {
      links: [
        to('services'),
        to('products'),
        to('portfolio'),
        { text: section, links: [to('about'), to('team'), to('careers')] },
        language,
      ],
      actions: [to('contact')],
    },
    footer: {
      links: [
        { title: section, links: [to('about'), to('team'), to('careers')] },
        { title: t(['Explore', 'بیشتر ببینید']), links: [to('services'), to('products'), to('portfolio')] },
        {
          title: t(labels.contact),
          links: [
            { text: channels.email, href: 'mailto:' + channels.email },
            { text: t(['WhatsApp', 'واتس‌اپ']), href: channels.whatsapp },
          ],
        },
        {
          title: t(['Resources', 'منابع']),
          links: [
            { text: t(['Studio journal', 'وبلاگ نقش']), href: link('home', lang) + 'blog/' },
            { text: 'Code Rush', href: '/code-rush/' },
            { text: 'پښتو', href: '/ps/' },
          ],
        },
      ],
      secondaryLinks: [
        { text: t(['Privacy', 'حریم خصوصی']), href: link('home', lang) + 'privacy.html' },
        { text: t(['Terms', 'شرایط استفاده']), href: link('home', lang) + 'terms.html' },
      ],
      socialLinks: [
        { ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: channels.instagram },
        { ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: channels.facebook },
      ],
      footNote: t(['Naqsh Digital Studio · Kabul, Afghanistan', 'استودیوی دیجیتال نقش · کابل، افغانستان']),
    },
  };
}
