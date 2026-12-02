const pageLanguage = new URL(window.location.href).searchParams.get('lang') === 'fa' ? 'fa' : 'en'
document.documentElement.lang = pageLanguage === 'fa' ? 'fa-AF' : 'en'
document.documentElement.dir = pageLanguage === 'fa' ? 'rtl' : 'ltr'

document.addEventListener('DOMContentLoaded', () => {
  if (pageLanguage === 'fa') document.title = document.documentElement.dataset.dariTitle
  for (const link of document.querySelectorAll('[data-switch]')) {
    const url = new URL(window.location.href)
    url.hash = ''
    if (link.dataset.switch === 'fa') url.searchParams.set('lang', 'fa')
    else url.searchParams.delete('lang')
    link.href = url.href
  }
})
