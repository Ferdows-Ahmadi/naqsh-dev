import { useEffect, useRef, useState } from 'react'
import { Type, Braces, Globe2, Layers, MapPin, Menu, Plus, X } from 'lucide-react'
import { contact, copy, founders, projectLinks } from './content.js'

const base = import.meta.env.BASE_URL
const assets = base + 'studio/'
const services = [Layers, Globe2, Braces, Type]
const sections = [['work', '#work'], ['services', '#services'], ['studio', '#about']]
const getLanguage = () => new URLSearchParams(window.location.search).get('lang') === 'fa' ? 'fa' : 'en'

function Logo({ label }) {
  return <a href="#top" className="brand" aria-label={'Naqsh · ' + label}>
    <img src={assets + 'wordmark.png'} width="560" height="167" alt="Naqsh" />
    <span>{label}</span>
  </a>
}

function Header({ t, lang, switchLanguage }) {
  const [open, setOpen] = useState(false)
  const header = useRef(null)
  const toggle = useRef(null)

  useEffect(() => {
    if (!open) return
    const outside = (event) => { if (!header.current.contains(event.target)) setOpen(false) }
    const onEscape = (event) => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus() }
    }
    const wide = window.matchMedia('(min-width: 781px)')
    const onResize = () => { if (wide.matches) setOpen(false) }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', onEscape)
    wide.addEventListener('change', onResize)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', onEscape)
      wide.removeEventListener('change', onResize)
    }
  }, [open])

  return <header ref={header} className="header">
    <div className="wrap masthead">
      <Logo label={t.studioName}/>
      <nav className={'navigation' + (open ? ' open' : '')} id="primary-nav" aria-label={t.nav}>
        {sections.map(([key, href]) => <a key={key} href={href} onClick={() => setOpen(false)}>{t[key]}</a>)}
        <a className="mobile-contact" href="#contact" onClick={() => setOpen(false)}>{t.start}</a>
      </nav>
      <div className="header-actions">
        <button className="language" type="button" aria-label={t.lang} onClick={() => { setOpen(false); switchLanguage() }}>
          <Globe2 size={16} aria-hidden="true"/><span lang={lang === 'fa' ? 'en' : 'fa-AF'}>{lang === 'fa' ? 'EN' : 'دری'}</span>
        </button>
        <a className="start" href="#contact">{t.start}</a>
        <button className="menu-button" type="button" ref={toggle} aria-label={t.menu} aria-controls="primary-nav" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      </div>
    </div>
  </header>
}

function Hero({ t }) {
  return <section className="hero">
    <div className="wrap hero-inner">
      <div className="hero-art" aria-hidden="true">
        <img src={assets + 'fold-1200.webp'} srcSet={assets + 'fold-640.webp 640w, ' + assets + 'fold-1200.webp 1200w'} sizes="(max-width: 680px) 100vw, 58vw" fetchPriority="high" alt="" width="1200" height="800"/>
      </div>
      <div className="hero-copy">
        <p className="location"><MapPin size={15} strokeWidth={1.7} aria-hidden="true"/>{t.location}</p>
        <h1>{t.hero[0]}<br/><em>{t.hero[1]}</em></h1>
        <p className="hero-intro">{t.intro}</p>
        <div className="actions"><a className="primary" href="#work">{t.seeWork}</a><a className="textlink" href="#about">{t.meetStudio}</a></div>
      </div>
    </div>
  </section>
}

function ProjectArt({ id }) {
  if (id === 'futsal') return <div className="project-art court" aria-hidden="true">
    <img src={assets + 'court-900.webp'} alt="" width="900" height="600" loading="lazy"/>
    <span className="court-word" dir="rtl" lang="fa-AF">فوتسال</span>
  </div>
  return <div className="project-art editorial" dir="ltr" aria-hidden="true">
    <div className="edition" lang="en">
      <div className="edition-title">Zhandark Daily</div>
      <div className="edition-rule"><span>Women</span><span>Life</span><span>Freedom</span></div>
      <div className="edition-columns"><img src={assets + 'girls-classroom-2.webp'} alt="" loading="lazy" width="550" height="263"/>
        <div className="edition-side"><img src={assets + 'schoolgirl.webp'} alt="" loading="lazy" width="280" height="420"/><i/><i/><i/></div>
      </div>
    </div>
  </div>
}

function FeaturedProject({ project, t }) {
  return <article className="feature">
    <a className="feature-link" href={projectLinks[project.id]} aria-label={t.view + ' · ' + project.name}>
      <ProjectArt id={project.id}/>
      <div className="feature-meta"><span>{t[project.type]}</span><span>{project.field}</span></div>
      <div className="feature-heading"><h3>{project.name}</h3><span className="feature-visit">{t.view}</span></div>
    </a>
    <p>{project.desc}</p>
  </article>
}

function Work({ t }) {
  const [filter, setFilter] = useState('all')
  const matches = t.projects.filter((p) => filter === 'all' || p.type === filter)
  const featured = matches.filter((p) => ['futsal','zhandark'].includes(p.id))
  const others = matches.filter((p) => !featured.includes(p))
  return <section id="work" className="wrap section work">
    <div className="work-heading"><h2>{t.selected}</h2>
      <div className="filters" role="group" aria-label={t.filters}>
        {['all','client','product'].map((key) => <button type="button" key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}>{t[key]}</button>)}
      </div>
    </div>
    <div className="features">{featured.map((p) => <FeaturedProject key={p.id} project={p} t={t}/>)}</div>
    <div id="products" className="index">
      <h3 className="index-title">{t.projectIndex}</h3>
      {others.map((p) => <div className="index-row" key={p.id}>
        <h4>{projectLinks[p.id] ? <a href={projectLinks[p.id]}>{p.name}</a> : p.name}</h4>
        <p>{p.desc}</p><span className="field-label">{p.field}</span>
      </div>)}
    </div>
  </section>
}

function Services({ t }) {
  return <section id="services" className="section service-section"><div className="wrap split">
    <div><p className="kicker">{t.services}</p><h2>{t.expertise}</h2></div>
    <div className="service-list">{t.servicesList.map(([name, desc], i) => {
      const Icon = services[i]
      return <details key={i} name="service" open={i === 0}><summary><Icon size={23} strokeWidth={1.5} aria-hidden="true"/>{name}<Plus size={19} className="plus" aria-hidden="true"/></summary><p>{desc}</p></details>
    })}</div>
  </div></section>
}

function Studio({ t, lang }) {
  return <section id="about" className="wrap section studio split">
    <div><p className="kicker">{t.about}</p><h2>{t.aboutTitle[0]}<br/><em>{t.aboutTitle[1]}</em></h2></div>
    <div className="studio-body"><p>{t.aboutP}</p>
      <div id="process"><h3>{t.process}</h3><p>{t.processText}</p></div>
      <div><h3>{t.founders}</h3><div className="founder-links">{founders.map((f) => <a key={f.email} href={'mailto:' + f.email}>{f[lang]}</a>)}</div></div>
    </div>
  </section>
}

function Footer({ t }) {
  return <>
    <section id="contact" className="contact"><div className="wrap">
      <p className="kicker">{t.contact}</p><h2>{t.contactTitle}</h2><p>{t.contactText}</p>
      <div className="actions"><a className="email" dir="ltr" href={'mailto:' + contact.email}>{contact.email}</a><a className="textlink" href={contact.whatsapp}>{t.message}</a></div>
    </div></section>
    <footer className="wrap footer">
      <div className="foot-main"><Logo label={t.studioName}/><nav aria-label={t.footerNav}>
        <a href={base + 'blog/'}>{t.journal}</a><a href={base + 'code-rush/'}>{t.game}</a><a href={contact.instagram}>Instagram</a><a href={contact.facebook}>Facebook</a>
      </nav></div>
      <div className="foot-bottom"><small>© {new Date().getFullYear()} Naqsh Digital Studio</small><div><a href={base + 'privacy.html'}>{t.privacy}</a><a href={base + 'terms.html'}>{t.terms}</a><a href="#top">{t.back}</a></div></div>
    </footer>
  </>
}

export default function App() {
  const [lang, setLang] = useState(getLanguage)
  const t = copy[lang]
  useEffect(() => {
    document.documentElement.lang = lang === 'fa' ? 'fa-AF' : 'en'
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr'
    document.title = t.title
  }, [lang, t.title])
  function switchLanguage() {
    const next = lang === 'en' ? 'fa' : 'en'
    const url = new URL(window.location.href)
    if (next === 'fa') url.searchParams.set('lang', next)
    else url.searchParams.delete('lang')
    window.history.replaceState(null, '', url)
    setLang(next)
  }
  return <div id="top">
    <a className="skip" href="#main">{t.skip}</a>
    <Header t={t} lang={lang} switchLanguage={switchLanguage}/>
    <main id="main"><Hero t={t}/><Work t={t}/><Services t={t}/><Studio t={t} lang={lang}/></main>
    <Footer t={t}/>
  </div>
}
