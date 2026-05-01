import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta.js'
import { useT } from '../i18n/LanguageContext.jsx'
import DecoBlob from '../components/DecoBlob.jsx'
import Reveal from '../components/Reveal.jsx'

export default function LearnPage() {
  const t = useT()
  usePageMeta({ title: t('meta.learn_title'), description: t('meta.learn_desc') })

  return (
    <>
      <header className="page-hero bg-leaf-light">
        <DecoBlob tone="leaf" size={600} opacity={0.12} top={-200} right={-150} />
        <DecoBlob tone="leaf" size={280} opacity={0.14} bottom={-80} left="5%" />
        <p className="page-hero__eyebrow" style={{ color: 'var(--leaf)' }}>{t('learn.hero.eyebrow')}</p>
        <h1 className="t-display page-hero__title">
          {t('learn.hero.title_lead')}<br />
          <span className="kw-leaf">{t('learn.hero.title_kw')}</span>
        </h1>
        <p className="page-hero__sub">{t('learn.hero.sub')}</p>
      </header>

      <TocStrip t={t} />

      <MpVsAdunSection t={t} />
      <RealScenariosSection t={t} />
      <ParliamentSection t={t} />
      <ElectionsSection t={t} />
      <FaqSection t={t} />
      <FinalCta t={t} />
    </>
  )
}

function TocStrip({ t }) {
  const toc = t('learn.toc')
  const [active, setActive] = useState(toc[0]?.id || '')

  useEffect(() => {
    const els = toc.map((i) => document.getElementById(i.id)).filter(Boolean)
    if (!els.length) return
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.25, 0.6] },
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [toc])

  return (
    <nav className="toc-strip" aria-label={t('learn.toc_aria')}>
      {toc.map((i) => (
        <a key={i.id} href={`#${i.id}`} className={`toc-link ${active === i.id ? 'is-active' : ''}`}>
          {i.label}
        </a>
      ))}
    </nav>
  )
}

function MpVsAdunSection({ t }) {
  const mpCard = t('learn.mp_vs_adun.mp_card')
  const adunCard = t('learn.mp_vs_adun.adun_card')
  const rows = t('learn.mp_vs_adun.compare_rows')
  const mpLabel = t('learn.mp_vs_adun.compare_mp')
  const adunLabel = t('learn.mp_vs_adun.compare_adun')
  return (
    <section className="learn-section learn-section--white" id="mp-vs-adun">
      <div className="section-inner">
        <p className="t-label" style={{ color: 'var(--leaf)', marginBottom: '1rem' }}>{t('learn.mp_vs_adun.eyebrow')}</p>
        <Reveal as="h2" className="t-headline">{t('learn.mp_vs_adun.title_lead')} <span className="kw-leaf">{t('learn.mp_vs_adun.title_kw')}</span></Reveal>
        <Reveal as="p" className="t-body" style={{ color: 'var(--ink-soft)', marginTop: '1.25rem' }}>
          {t('learn.mp_vs_adun.sub')}
        </Reveal>

        <div className="role-intro">
          <Reveal className="role-card role-card--mp">
            <div className="role-card__label">{mpCard.label}</div>
            <div className="role-card__title">{mpCard.title}</div>
            <p className="role-card__body">{mpCard.body}</p>
            <div className="role-card__num">{mpCard.num}</div>
            <div className="role-card__num-label">{mpCard.num_label}</div>
          </Reveal>
          <Reveal className="role-card role-card--adun" delay={1}>
            <div className="role-card__label">{adunCard.label}</div>
            <div className="role-card__title">{adunCard.title}</div>
            <p className="role-card__body">{adunCard.body}</p>
            <div className="role-card__num">{adunCard.num}</div>
            <div className="role-card__num-label">{adunCard.num_label}</div>
          </Reveal>
        </div>

        <Reveal className="compare-table" style={{ marginTop: '3rem' }}>
          <div className="compare-header compare-header--blank" />
          <div className="compare-header compare-header--mp">{t('learn.mp_vs_adun.compare_mp')}</div>
          <div className="compare-header compare-header--adun">{t('learn.mp_vs_adun.compare_adun')}</div>

          {rows.map(([label, mp, adun]) => (
            <div key={label} className="compare-row">
              <div className="compare-cell compare-cell--label">{label}</div>
              <div className="compare-cell compare-cell--mp" data-tag={mpLabel}>{mp}</div>
              <div className="compare-cell compare-cell--adun" data-tag={adunLabel}>{adun}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

function RealScenariosSection({ t }) {
  const scenarios = t('learn.scenarios')
  return (
    <section className="learn-section learn-section--leaf" id="real-scenarios">
      <DecoBlob tone="leaf" size={500} opacity={0.12} top={-180} right={-120} />
      <div className="section-inner">
        <p className="t-label" style={{ color: 'var(--leaf)', marginBottom: '1rem' }}>{t('learn.scenarios_section.eyebrow')}</p>
        <Reveal as="h2" className="t-headline">{t('learn.scenarios_section.title_lead')}<br /><span className="kw-leaf">{t('learn.scenarios_section.title_kw')}</span></Reveal>
        <Reveal as="p" className="t-body" style={{ color: 'var(--ink-soft)', marginTop: '1.25rem' }}>
          {t('learn.scenarios_section.sub')}
        </Reveal>

        <div className="scenarios-grid">
          {scenarios.map((s, i) => (
            <Reveal key={s.situation} className={`scenario-card scenario-card--${s.tone}`} delay={Math.min(Math.floor(i / 2), 3)}>
              <div className="scenario-card__icon" aria-hidden="true">{s.icon}</div>
              <div>
                <div className="scenario-card__who">{s.who}</div>
                <div className="scenario-card__situation">{s.situation}</div>
                <div className="scenario-card__why">{s.why}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ParliamentSection({ t }) {
  const tiers = t('learn.parliament.tiers')
  return (
    <section className="learn-section learn-section--white" id="parliament">
      <div className="section-inner">
        <p className="t-label" style={{ color: 'var(--leaf)', marginBottom: '1rem' }}>{t('learn.parliament.eyebrow')}</p>
        <Reveal as="h2" className="t-headline">{t('learn.parliament.title_lead')}<br /><span className="kw-leaf">{t('learn.parliament.title_kw')}</span></Reveal>
        <Reveal as="p" className="t-body" style={{ color: 'var(--ink-soft)', marginTop: '1.25rem' }}>
          {t('learn.parliament.sub')}
        </Reveal>

        <div className="parliament-diagram">
          {tiers.map((tier, i) => (
            <Reveal key={tier.title} className={`parl-tier parl-tier--${tier.tone}`} delay={Math.min(i, 3)}>
              <div className="parl-tier__num">{tier.num}</div>
              <div>
                <div className="parl-tier__title">{tier.title}</div>
                <div className="parl-tier__body">{tier.body}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ElectionsSection({ t }) {
  const elections = t('learn.elections')
  const voterCard = t('learn.elections_section.voter_card')
  return (
    <section className="learn-section learn-section--leaf" id="elections">
      <DecoBlob tone="leaf" size={500} opacity={0.12} top={-180} right={-120} />
      <div className="section-inner">
        <p className="t-label" style={{ color: 'var(--leaf)', marginBottom: '1rem' }}>{t('learn.elections_section.eyebrow')}</p>
        <Reveal as="h2" className="t-headline">{t('learn.elections_section.title_lead')}<br /><span className="kw-leaf">{t('learn.elections_section.title_kw')}</span></Reveal>
        <Reveal as="p" className="t-body" style={{ color: 'var(--ink-soft)', marginTop: '1.25rem' }}>
          {t('learn.elections_section.sub')}
        </Reveal>

        <div className="timeline">
          {elections.map((e, i) => (
            <Reveal key={e.title} className="timeline-item" delay={Math.min(i, 3)}>
              <div className={`timeline-dot timeline-dot--${e.dot}`}>{e.tag}</div>
              <div>
                <div className="timeline-content__year">{e.year}</div>
                <div className="timeline-content__title">{e.title}</div>
                <p className="timeline-content__body">{e.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <p style={{ fontSize: '0.85rem', color: 'var(--ink-faint)', marginTop: '1.5rem' }}>
          {t('learn.elections_section.sources_note_lead')}{' '}
          <Link to="/methodology" style={{ color: 'var(--leaf)', fontWeight: 700 }}>{t('learn.elections_section.sources_note_link')}</Link>{t('learn.elections_section.sources_note_tail')}
        </p>

        <Reveal style={{ display: 'block', marginTop: '3rem' }}>
          <div style={{ background: 'var(--leaf)', borderRadius: 'var(--r-card)', padding: '2rem 2.5rem', maxWidth: 560 }}>
            <div className="t-label" style={{ color: 'rgba(255,255,255,0.65)', marginBottom: '0.5rem' }}>{voterCard.eyebrow}</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'white', lineHeight: 1.1, marginBottom: '0.75rem' }}>
              {voterCard.title}
            </div>
            <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.78)', lineHeight: 1.65 }}>
              {voterCard.body}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function FaqSection({ t }) {
  const faqs = t('learn.faqs')
  const [open, setOpen] = useState(0)
  return (
    <section className="learn-section learn-section--white" id="faq">
      <div className="section-inner">
        <p className="t-label" style={{ color: 'var(--leaf)', marginBottom: '1rem' }}>{t('learn.faq_section.eyebrow')}</p>
        <Reveal as="h2" className="t-headline">{t('learn.faq_section.title_lead')}<br /><span className="kw-leaf">{t('learn.faq_section.title_kw')}</span></Reveal>

        <div className="faq-list">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div className="faq-item" key={f.q}>
                <button
                  type="button"
                  className={`faq-q ${isOpen ? 'is-open' : ''}`}
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span>{f.q}</span>
                  <svg className="faq-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
                {isOpen && <div className="faq-a">{f.a}</div>}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function FinalCta({ t }) {
  return (
    <section className="learn-section learn-section--leaf">
      <div className="section-inner">
        <Reveal className="learn-cta">
          <h3>{t('learn.final_cta.title_lead')}<br />{t('learn.final_cta.title_kw')}</h3>
          <p>{t('learn.final_cta.body')}</p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link className="btn btn--white" to="/find">{t('learn.final_cta.cta')}</Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
