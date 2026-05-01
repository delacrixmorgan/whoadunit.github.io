import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta.js'
import { useT } from '../i18n/LanguageContext.jsx'
import DecoBlob from '../components/DecoBlob.jsx'
import Reveal from '../components/Reveal.jsx'

export default function MethodologyPage() {
  const t = useT()
  usePageMeta({ title: t('meta.methodology_title'), description: t('meta.methodology_desc') })

  return (
    <>
      <header className="page-hero bg-ink">
        <DecoBlob tone="gold" size={520} opacity={0.10} top={-180} right={-120} />
        <DecoBlob tone="gold" size={300} opacity={0.07} bottom={-100} left="5%" />
        <p className="page-hero__eyebrow" style={{ color: 'var(--gold)' }}>{t('methodology.hero.eyebrow')}</p>
        <h1 className="t-display page-hero__title">
          {t('methodology.hero.title_lead')}<br />
          <span className="kw-gold">{t('methodology.hero.title_kw')}</span>{t('methodology.hero.title_tail')}
        </h1>
        <p className="page-hero__sub">
          {t('methodology.hero.sub_a')} <strong>{t('methodology.hero.sub_strong')}</strong> {t('methodology.hero.sub_b')}
        </p>
      </header>

      <PrinciplesSection t={t} />
      <SourcesSection t={t} />
      <GapsSection t={t} />
      <ClosingSection t={t} />
    </>
  )
}

function PrinciplesSection({ t }) {
  const lead = t('methodology.principles.lead')
  const annCard = t('methodology.principles.ann_card')
  const annLicence = t('methodology.principles.ann_licence')
  const annBlock = t('methodology.principles.ann_block')
  return (
    <section className="m-section m-section--paper" id="principles">
      <div className="section-inner">
        <p className="t-label" style={{ color: 'var(--gold)', marginBottom: '1rem' }}>{t('methodology.principles.eyebrow')}</p>
        <Reveal as="h2" className="t-headline">{t('methodology.principles.title_lead')}<br /><span className="kw-gold">{t('methodology.principles.title_kw')}</span></Reveal>
        <Reveal as="p" className="t-body" style={{ color: 'var(--ink-soft)', marginTop: '1.25rem' }}>
          {t('methodology.principles.sub')}
        </Reveal>

        <Reveal className="principles-grid">
          <div className="lead-principle">
            <div className="lead-principle__blob" />
            <div>
              <div className="lead-principle__eyebrow">{lead.eyebrow}</div>
              <div className="lead-principle__title">{lead.title}</div>
            </div>
            <p className="lead-principle__body">{lead.body}</p>
          </div>

          <div className="annotations">
            <div className="ann-ink">
              <div className="ann-ink__blob" aria-hidden="true" />
              <div className="ann-ink__num">{annCard.num}</div>
              <div className="ann-ink__title">{annCard.title}</div>
              <p className="ann-ink__body">{annCard.body}</p>
            </div>

            <div className="ann-gold">
              <div className="ann-gold__num">{annLicence.num}</div>
              <div className="ann-gold__title">{annLicence.title}</div>
              <p className="ann-gold__body">
                {annLicence.body_a}{' '}
                <span className="ann-gold__pill">{annLicence.pill}</span>
                {annLicence.body_b}
              </p>
              <a
                className="ann-gold__cta"
                href="https://github.com/delacrixmorgan/whoadunit.github.io/blob/main/LICENSE.md"
                target="_blank"
                rel="noopener noreferrer"
              >
                {annLicence.cta}
                <span className="ann-gold__cta-arrow" aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="ann-paper">
              <div className="ann-paper__topbar" />
              <div className="ann-paper__num">{annBlock.num}</div>
              <div className="ann-paper__title">{annBlock.title}</div>
              <p className="ann-paper__body">{annBlock.body}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function SourcesSection({ t }) {
  const sources = t('methodology.sources')
  return (
    <section className="m-section m-section--ink" id="sources">
      <DecoBlob tone="gold" size={500} opacity={0.08} top={-180} right={-120} />
      <div className="section-inner">
        <p className="t-label" style={{ color: 'var(--gold)', marginBottom: '1rem' }}>{t('methodology.sources_section.eyebrow')}</p>
        <Reveal as="h2" className="t-headline">{t('methodology.sources_section.title_lead')} <span className="kw-gold">{t('methodology.sources_section.title_kw')}</span>{t('methodology.sources_section.title_tail')}</Reveal>
        <Reveal as="p" className="t-body" style={{ color: 'rgba(255, 255, 255, 0.65)', marginTop: '1.25rem' }}>
          {t('methodology.sources_section.sub')}
        </Reveal>

        <div className="timeline">
          {sources.map((s, i) => (
            <Reveal key={s.title} className="timeline-item" delay={Math.min(i, 3)}>
              <div className={`timeline-dot timeline-dot--${s.dot}`}>{s.tag}</div>
              <div className="timeline-content">
                <div className="timeline-content__year">{s.year}</div>
                <div className="timeline-content__title">{s.title}</div>
                <p className="timeline-content__body">{s.purpose}</p>
                <a className="source-chip" href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.chip || t('methodology.sources_section.source_chip')} <span className="source-chip__arrow" aria-hidden="true">↗</span>
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function GapsSection({ t }) {
  const gaps = t('methodology.gaps')
  return (
    <section className="m-section m-section--paper" id="limitations">
      <DecoBlob tone="gold" size={480} opacity={0.08} top={-160} right={-120} />
      <div className="section-inner">
        <p className="t-label" style={{ color: 'var(--gold)', marginBottom: '1rem' }}>{t('methodology.gaps_section.eyebrow')}</p>
        <Reveal as="h2" className="t-headline">{t('methodology.gaps_section.title_lead')} <span className="kw-gold">{t('methodology.gaps_section.title_kw')}</span>{t('methodology.gaps_section.title_tail')}</Reveal>
        <Reveal as="p" className="t-body" style={{ color: 'var(--ink-soft)', marginTop: '1.25rem' }}>
          {t('methodology.gaps_section.sub')}
        </Reveal>

        <Reveal className="missing-grid">
          <ul className="missing-list">
            {gaps.map((g, i) => (
              <li key={g.title}>
                <span className="missing-list__icon">{i + 1}</span>
                <span><strong>{g.title}</strong> {g.body}</span>
              </li>
            ))}
          </ul>

          <div className="missing-pull">
            <div className="missing-pull__blob" />
            <div className="missing-pull__eyebrow">{t('methodology.gaps_section.pull_eyebrow')}</div>
            <p className="missing-pull__quote">{t('methodology.gaps_section.pull_quote')}</p>
          </div>
        </Reveal>

        <Reveal style={{ display: 'block', marginTop: '3rem' }}>
          <Link className="btn btn--rose" to="/volunteer">{t('methodology.gaps_section.cta')}</Link>
        </Reveal>
      </div>
    </section>
  )
}

function ClosingSection({ t }) {
  return (
    <section className="m-section m-section--gold">
      <div className="section-inner">
        <Reveal className="closing-cta">
          <div className="closing-cta__blob" />
          <h3>{t('methodology.closing.title_lead')}<br />{t('methodology.closing.title_kw')}</h3>
          <p>{t('methodology.closing.body')}</p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
            <Link className="btn btn--white" to="/find">{t('methodology.closing.cta')}</Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
