import { useEffect, useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { casesData } from './casesData'
import { useLang } from './LanguageContext'
import { t } from './i18n'
import './CaseDetail.css'

export default function CaseDetail() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)
  const { lang, toggleLang } = useLang()
  const tr = t[lang]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  const caseItem = casesData.find(c => c.slug === slug)

  if (!caseItem) {
    return (
      <div className="case-not-found">
        <p>{tr.caseDetail.notFound}</p>
        <Link to="/" className="btn btn--primary">{tr.caseDetail.backHome}</Link>
      </div>
    )
  }

  const ctr = lang === 'en' ? caseItem.en : caseItem

  return (
    <div className="app">
      {/* NAV */}
      <header className={`nav${scrolled ? ' nav--scrolled' : ''}`}>
        <div className="nav__inner">
          <Link to="/" className="nav__logo">
            <span className="nav__logo-dot" />
            Willian Correa
          </Link>
          <nav className="nav__links">
            <Link to="/#about">{tr.nav.about}</Link>
            <Link to="/#results">{tr.nav.results}</Link>
            <Link to="/#cases">{tr.nav.cases}</Link>
            <Link to="/#contact" className="nav__cta">{tr.nav.contact}</Link>
            <button
              className="nav__lang-toggle"
              onClick={toggleLang}
              aria-label="Toggle language"
            >
              {lang === 'pt' ? 'EN' : 'PT'}
            </button>
          </nav>
        </div>
      </header>

      {/* HERO DO CASE */}
      <section className="cd-hero">
        <div className="cd-hero__bg-grid" aria-hidden="true" />
        <div className="cd-hero__glow" aria-hidden="true" />
        <div className="container cd-hero__inner">
          <button className="cd-back" onClick={() => navigate('/')}>
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            {tr.caseDetail.backLabel}
          </button>
          <div className="cd-hero__tag-row">
            <span className="case-card__tag">{ctr.tag}</span>
          </div>
          <h1 className="cd-hero__title">{ctr.title}</h1>
          <p className="cd-hero__subtitle">{ctr.subtitle}</p>
          <div className="cd-impact">
            <span className="cd-impact__label">{tr.caseDetail.impactLabel}</span>
            <span className="cd-impact__value">{ctr.impact}</span>
          </div>
        </div>
      </section>

      {/* CONTEÚDO */}
      <section className="cd-body">
        <div className="container cd-grid">

          {/* COLUNA ESQUERDA */}
          <aside className="cd-sidebar">
            <div className="cd-block cd-block--highlight">
              <h3 className="cd-block__title">{tr.caseDetail.keyDecisionLabel}</h3>
              <p className="cd-block__decision">{ctr.keyDecision}</p>
            </div>
            <div className="cd-block">
              <h3 className="cd-block__title">{tr.caseDetail.actionsLabel}</h3>
              <ul className="cd-action-list">
                {ctr.actions.map((a, i) => (
                  <li key={i} className="cd-action-list__item">
                    <span className="cd-action-list__num">{String(i + 1).padStart(2, '0')}</span>
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* COLUNA DIREITA */}
          <div className="cd-main">
            <div className="cd-block">
              <h3 className="cd-block__title">{tr.caseDetail.contextLabel}</h3>
              <p className="cd-block__text">{ctr.context}</p>
            </div>

            <div className="cd-block">
              <h3 className="cd-block__title">{tr.caseDetail.problemLabel}</h3>
              <ul className="cd-problem-list">
                {ctr.problem.map((p, i) => (
                  <li key={i} className="cd-problem-list__item">
                    <span className="cd-problem-list__dot" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <div className="cd-block cd-block--results">
              <h3 className="cd-block__title">{tr.caseDetail.resultsLabel}</h3>
              <ul className="cd-result-list">
                {ctr.results.map((r, i) => (
                  <li key={i} className="cd-result-list__item">
                    <span className="cd-result-list__check" aria-hidden="true">✓</span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </section>

      {/* FOOTER */}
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

