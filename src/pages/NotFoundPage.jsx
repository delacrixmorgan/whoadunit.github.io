import { Link } from 'react-router-dom'
import { useT } from '../i18n/LanguageContext.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'
import DecoBlob from '../components/DecoBlob.jsx'
import Reveal from '../components/Reveal.jsx'

export default function NotFoundPage() {
  const t = useT()
  usePageMeta({
    title: t('meta.notFound_title'),
    description: t('meta.notFound_desc'),
  })

  const factSegments = t('notFound.fact_body')

  return (
    <section className="notfound-section">
      <DecoBlob tone="rose" size={460} opacity={0.14} top={-160} right={-100} />
      <DecoBlob tone="gold" size={340} opacity={0.16} bottom={-120} left={-80} />

      <div className="notfound-inner">

        <Reveal>
          <div className="notfound-hero">
            <div className="notfound-404" aria-label={t('notFound.chair_aria')}>
              <span>4</span>
              <span className="notfound-404__chair">
                <span className="notfound-404__q" aria-hidden="true">?</span>
                <span aria-hidden="true">🪑</span>
              </span>
              <span>4</span>
            </div>
            <div className="notfound-floor" aria-hidden="true">
              <span className="notfound-tumbleweed">🌾</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={1}>
          <div className="notfound-eyebrow">
            <span className="notfound-eyebrow__bm">{t('notFound.eyebrow_bm')}</span>
            <span aria-hidden="true">·</span>
            <span>{t('notFound.eyebrow_en')}</span>
          </div>
        </Reveal>

        <Reveal delay={2}>
          <div className="notfound-text">
            <h1 className="notfound-text__lead">{t('notFound.headline')}</h1>
            <p className="notfound-text__body">
              {t('notFound.body')}{' '}
              <span className="notfound-shrug" aria-hidden="true">¯\_(ツ)_/¯</span>
            </p>
          </div>
        </Reveal>

        <Reveal delay={3}>
          <div className="notfound-ctas">
            <Link to="/" className="btn btn--ghost">{t('notFound.cta_home')}</Link>
            <Link to="/find" className="btn btn--violet">
              {t('notFound.cta_browse')}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Reveal>

        <Reveal delay={3}>
          <div className="notfound-fact">
            <span className="notfound-fact__icon" aria-hidden="true">🗳️</span>
            <div>
              <div className="notfound-fact__label">{t('notFound.fact_label')}</div>
              <p className="notfound-fact__text">
                {factSegments.map((seg, i) =>
                  seg.t === 'bold'
                    ? <strong key={i}>{seg.v}</strong>
                    : <span key={i}>{seg.v}</span>
                )}
              </p>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  )
}
