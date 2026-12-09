import {
  labels,
  link,
  localized,
  locales,
  languageNames,
  languageTags,
  channels,
  type Page,
  type Locale,
  type Translation,
} from './content';

export function navigation(lang: Locale, page: Page) {
  const t = (p: Translation) => localized(p, lang);
  const to = (p: Page) => ({ text: t(labels[p]), href: link(p, lang) });
  const section = t(['Studio', 'استودیو', 'سټوډیو']);
  const language = {
    text: languageNames[lang],
    links: locales.map((locale) => ({
      text: languageNames[locale],
      href: link(page, locale),
      hreflang: languageTags[locale],
    })),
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
        {
          title: t(['Explore', 'بیشتر ببینید', 'نور وګورئ']),
          links: [to('services'), to('products'), to('portfolio')],
        },
        {
          title: t(labels.contact),
          links: [
            { text: channels.email, href: 'mailto:' + channels.email },
            { text: t(['WhatsApp', 'واتس‌اپ', 'واټس‌اپ']), href: channels.whatsapp },
          ],
        },
        {
          title: t(['Resources', 'منابع', 'سرچینې']),
          links: [
            { text: t(['Studio journal', 'وبلاگ نقش', 'د نقش وبلاګ']), href: link('home', lang) + 'blog/' },
            { text: 'Code Rush', href: '/code-rush/' },
          ],
        },
      ],
      secondaryLinks: [
        { text: t(['Privacy', 'حریم خصوصی', 'محرمیت']), href: link('home', lang) + 'privacy.html' },
        { text: t(['Terms', 'شرایط استفاده', 'د کارولو شرطونه']), href: link('home', lang) + 'terms.html' },
      ],
      socialLinks: [
        { ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: channels.instagram },
        { ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: channels.facebook },
      ],
      footNote: t([
        'Naqsh Digital Studio · Kabul, Afghanistan',
        'استودیوی دیجیتال نقش · کابل، افغانستان',
        'نقش ډیجیټل سټوډیو · کابل، افغانستان',
      ]),
    },
  };
}
