(() => {
  const root = document.documentElement
  const supported = ['en', 'fa', 'ps']
  const langFor = lang => ({ en: 'en', fa: 'fa-AF', ps: 'ps-AF' })[lang]
  const preferences = {
    read(key) { try { return localStorage.getItem(key) } catch { return null } },
    save(key, value) { try { localStorage.setItem(key, value) } catch { /* Optional. */ } },
  }
  const theme = preferences.read('naqsh-theme')
  if (theme === 'dark' || theme === 'light') root.dataset.theme = theme
  const here = new URL(location.href)
  const explicit = here.searchParams.get('lang')

  // Static authoring copies are still available when Vite serves public/ directly.
  if (!root.dataset.publishingLang) {
    if (explicit === 'fa') {
      root.lang = langFor(explicit)
      root.dir = 'rtl'
      if (root.dataset.dariTitle) document.title = root.dataset.dariTitle
    }
    return
  }

  function editionUrl(lang) {
    return [...document.querySelectorAll('[data-locale]')].find(link => link.dataset.locale === lang)?.href
  }

  document.addEventListener('DOMContentLoaded', () => {
    const error = root.hasAttribute('data-error-page')
    const routeLanguage = root.dataset.publishingLang
    const firstSegment = here.pathname.replace(/^\/naqsh-dev\//, '/').split('/').filter(Boolean)[0]
    const preferred = supported.includes(explicit) ? explicit : error && ['fa', 'ps'].includes(firstSegment)
      ? firstSegment : error && routeLanguage === 'en' && firstSegment !== '404.html' ? preferences.read('naqsh-language') : null
    const target = preferred && editionUrl(preferred)
    if (target && (here.searchParams.has('lang') || preferred !== routeLanguage)) {
      if (supported.includes(explicit)) preferences.save('naqsh-language', explicit)
      const url = new URL(target)
      if (!error) {
        for (const [key, value] of here.searchParams) if (key !== 'lang') url.searchParams.append(key, value)
        url.hash = here.hash
      }
      if (url.href !== here.href) {
        location.replace(url)
        return
      }
    }

    for (const link of document.querySelectorAll('[data-locale]')) {
      if (!error) {
        const url = new URL(link.href)
        for (const [key, value] of here.searchParams) if (key !== 'lang') url.searchParams.append(key, value)
        url.hash = here.hash
        link.href = url.href
      }
      link.addEventListener('click', () => preferences.save('naqsh-language', link.dataset.locale))
    }

    const themeButton = document.querySelector('[data-publishing-theme]')
    if (themeButton) {
      const system = matchMedia('(prefers-color-scheme: dark)')
      const dark = () => root.dataset.theme === 'dark' || (!root.dataset.theme && system.matches)
      const paint = () => themeButton.setAttribute('aria-pressed', String(dark()))
      themeButton.hidden = false
      paint()
      themeButton.addEventListener('click', () => {
        root.dataset.theme = dark() ? 'light' : 'dark'
        preferences.save('naqsh-theme', root.dataset.theme)
        paint()
      })
      system.addEventListener('change', paint)
    }

    const copy = document.getElementById('copyLink')
    if (!copy || !navigator.clipboard) return
    copy.hidden = false
    const status = document.getElementById('copyStatus')
    copy.addEventListener('click', async () => {
      try {
        const canonical = document.querySelector('link[rel="canonical"]')?.href || location.href
        await navigator.clipboard.writeText(canonical)
        status.textContent = copy.dataset.copied
      } catch {
        status.textContent = copy.dataset.failed
      }
      copy.textContent = status.textContent
      setTimeout(() => { copy.textContent = copy.dataset.copy }, 1600)
    })
  })
})()
