import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { casesData } from './casesData'
import { useLang } from './LanguageContext'
import { t } from './i18n'
import './App.css'

const PHOTO_URL = 'https://williancorrea.lovable.app/assets/willian-photo-DzYWFqOZ.png'

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { lang, toggleLang } = useLang()
  const tr = t[lang]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="app">
      {/* ── NAV ── */}
      <header className={`nav${scrolled ? ' nav--scrolled' : ''}`}>
        <div className="nav__inner">
          <a href="#hero" className="nav__logo">
            <span className="nav__logo-dot" />
            Willian Correa
          </a>
          <nav className={`nav__links${menuOpen ? ' nav__links--open' : ''}`}>
            <a href="#about" onClick={() => setMenuOpen(false)}>{tr.nav.about}</a>
            <a href="#results" onClick={() => setMenuOpen(false)}>{tr.nav.results}</a>
            <a href="#cases" onClick={() => setMenuOpen(false)}>{tr.nav.cases}</a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="nav__cta">
              {tr.nav.contact}
            </a>
            <button
              className="nav__lang-toggle"
              onClick={() => { toggleLang(); setMenuOpen(false) }}
              aria-label="Toggle language"
            >
              {lang === 'pt' ? 'EN' : 'PT'}
            </button>
          </nav>
          <button
            className="nav__hamburger"
            aria-label="Menu"
            onClick={() => setMenuOpen(o => !o)}
          >
            <span className={menuOpen ? 'open' : ''} />
            <span className={menuOpen ? 'open' : ''} />
            <span className={menuOpen ? 'open' : ''} />
          </button>
        </div>
      </header>

      {/* ── HERO ── */}
      <section id="hero" className="hero">
        <div className="hero__bg-grid" aria-hidden="true" />
        <div className="hero__glow hero__glow--1" aria-hidden="true" />
        <div className="hero__glow hero__glow--2" aria-hidden="true" />
        <div className="hero__content">
          <span className="hero__badge">{tr.hero.badge}</span>
          <h1 className="hero__name">Willian Correa</h1>
          <p className="hero__tagline">
            {tr.hero.taglinePre.split('\n').map((line, i, arr) => (
              <span key={i}>{line}{i < arr.length - 1 && <br />}</span>
            ))}
            <span className="hero__accent">{tr.hero.taglineAccent1}</span>
            {tr.hero.taglineMid}
            <span className="hero__accent">{tr.hero.taglineAccent2}</span>
            {tr.hero.taglinePost}
          </p>
          <p className="hero__sub">{tr.hero.sub}</p>
          <div className="hero__actions">
            <a href="#results" className="btn btn--primary">{tr.hero.ctaPrimary}</a>
            <a href="#contact" className="btn btn--ghost">{tr.hero.ctaGhost}</a>
          </div>
        </div>
        <div className="hero__scroll-hint" aria-hidden="true">
          <span />
        </div>
      </section>

      {/* ── RESULTADOS ── */}
      <section id="results" className="section section--dark">
        <div className="container">
          <div className="section__header">
            <span className="section__tag">{tr.results.tag}</span>
            <h2 className="section__title">{tr.results.title}</h2>
            <p className="section__subtitle">{tr.results.subtitle}</p>
          </div>
          <div className="metrics">
            {tr.results.metrics.map((m, i) => (
              <div key={i} className="metric-card">
                <div className="metric-card__value">{m.value}</div>
                <div className="metric-card__label">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOBRE ── */}
      <section id="about" className="section">
        <div className="container">
          <div className="about">
            <div className="about__image-wrap">
              <img
                src={PHOTO_URL}
                alt="Willian Correa"
                className="about__image"
                loading="lazy"
              />
              <div className="about__image-glow" aria-hidden="true" />
            </div>
            <div className="about__text">
              <span className="section__tag">{tr.about.tag}</span>
              <h2 className="section__title about__title">{tr.about.title}</h2>
              <div className="about__paragraphs">
                <p>
                  {tr.about.p1pre}<strong>{tr.about.p1bold}</strong>{tr.about.p1post}
                </p>
                <p>
                  {tr.about.p2pre}<em>{tr.about.p2em1}</em>{tr.about.p2mid}<em>{tr.about.p2em2}</em>{tr.about.p2post}
                </p>
                <p>
                  {tr.about.p3pre}<strong>{tr.about.p3bold}</strong>{tr.about.p3post}
                </p>
                <p>{tr.about.p4}</p>
              </div>
              <div className="about__tags">
                {tr.about.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CASES ── */}
      <section id="cases" className="section section--dark">
        <div className="container">
          <div className="section__header">
            <span className="section__tag">{tr.cases.tag}</span>
            <h2 className="section__title">{tr.cases.title}</h2>
            <p className="section__subtitle">{tr.cases.subtitle}</p>
          </div>
          <div className="cases-grid">
            {casesData.map((c) => {
              const ctr = lang === 'en' ? c.en : c
              return (
                <Link key={c.slug} to={`/case/${c.slug}`} className="case-card case-card--link">
                  <div className="case-card__top">
                    <span className="case-card__tag">{ctr.tag}</span>
                  </div>
                  <h3 className="case-card__title">{ctr.title}</h3>
                  <p className="case-card__desc">{ctr.subtitle}</p>
                  <div className="case-card__highlight">
                    <span className="case-card__highlight-dot" />
                    {ctr.impact}
                    <span className="case-card__arrow">→</span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── CONTATO ── */}
      <section id="contact" className="section contact">
        <div className="contact__glow" aria-hidden="true" />
        <div className="container contact__inner">
          <span className="section__tag">{tr.contact.tag}</span>
          <h2 className="section__title contact__title">
            {tr.contact.titleLine1}<br />{tr.contact.titleLine2}
          </h2>
          <p className="section__subtitle contact__sub">{tr.contact.sub}</p>
          <div className="contact__actions">
            <a
              href="https://www.linkedin.com/in/willianaccorrea/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              {tr.contact.linkedin}
            </a>
            <a
              href="mailto:williancorrea.ac@gmail.com"
              className="btn btn--ghost"
            >
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              {tr.contact.email}
            </a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="container footer__inner">
          <span className="footer__name">Willian Correa</span>
          <span className="footer__copy">{tr.footer.copy}</span>
          <div className="footer__links">
            <a href="https://www.linkedin.com/in/willianaccorrea/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="mailto:williancorrea.ac@gmail.com">E-mail</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

