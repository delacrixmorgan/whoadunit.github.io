import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta.js'
import { useT } from '../i18n/LanguageContext.jsx'
import DecoBlob from '../components/DecoBlob.jsx'
import Reveal from '../components/Reveal.jsx'

export default function VolunteerPage() {
  const t = useT()
  usePageMeta({ title: t('meta.volunteer_title'), description: t('meta.volunteer_desc') })

  return (
    <>
      <header className="page-hero bg-gold-light">
        <DecoBlob tone="gold" size={600} opacity={0.12} top={-200} right={-150} />
        <DecoBlob tone="rose" size={280} opacity={0.14} bottom={-80} left="5%" />
        <p className="page-hero__eyebrow" style={{ color: 'var(--gold)' }}>{t('volunteer.hero.eyebrow')}</p>
        <h1 className="t-display page-hero__title">
          {t('volunteer.hero.title_lead')}<br /><span className="kw-gold">{t('volunteer.hero.title_kw')}</span>
        </h1>
        <p className="page-hero__sub">
          {t('volunteer.hero.sub')}
        </p>
      </header>

      <WhySection t={t} />
      <HowSection t={t} />
      <SubmitSection t={t} />
      <PhilosophySection t={t} />
      <FinalCta t={t} />
    </>
  )
}

function WhySection({ t }) {
  const cards = t('volunteer.why_cards')
  return (
    <section className="v-section v-section--white" id="why">
      <div className="section-inner">
        <p className="t-label" style={{ color: 'var(--gold)', marginBottom: '1rem' }}>{t('volunteer.why_section.eyebrow')}</p>
        <Reveal as="h2" className="t-headline">{t('volunteer.why_section.title_lead')} <span className="kw-gold">{t('volunteer.why_section.title_kw')}</span></Reveal>
        <Reveal as="p" className="t-body" style={{ color: 'var(--ink-soft)', marginTop: '1.25rem' }}>
          {t('volunteer.why_section.sub')}
        </Reveal>

        <div className="why-grid">
          {cards.map((c, i) => (
            <Reveal key={c.title} className={`why-card why-card--${i + 1}`} delay={Math.min(i, 3)}>
              <div className="why-card__icon" aria-hidden="true">{c.icon}</div>
              <div className="why-card__title">{c.title}</div>
              <div className="why-card__body">{c.body}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function HowSection({ t }) {
  const steps = t('volunteer.contrib_steps')
  return (
    <section className="v-section v-section--white" id="how">
      <div className="section-inner">
        <p className="t-label" style={{ color: 'var(--gold)', marginBottom: '1rem' }}>{t('volunteer.how_section.eyebrow')}</p>
        <Reveal as="h2" className="t-headline">{t('volunteer.how_section.title_lead')} <span className="kw-gold">{t('volunteer.how_section.title_kw')}</span></Reveal>
        <Reveal as="p" className="t-body" style={{ color: 'var(--ink-soft)', marginTop: '1.25rem' }}>
          {t('volunteer.how_section.sub')}
        </Reveal>

        <div className="contribute-steps">
          {steps.map((s, i) => (
            <Reveal key={s.title} className="contrib-step" delay={Math.min(i, 3)}>
              <div className="contrib-step__num">{i + 1}</div>
              <div>
                <div className="contrib-step__title">{s.title}</div>
                <p className="contrib-step__body">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function SubmitSection({ t }) {
  return (
    <section className="v-section v-section--gold" id="submit">
      <DecoBlob tone="gold" size={450} opacity={0.12} top={-160} right={-120} />
      <div className="section-inner">
        <p className="t-label" style={{ color: 'var(--gold)', marginBottom: '1rem' }}>{t('volunteer.submit_section.eyebrow')}</p>
        <Reveal as="h2" className="t-headline">{t('volunteer.submit_section.title_lead')}<br /><span className="kw-gold">{t('volunteer.submit_section.title_kw')}</span></Reveal>
        <Reveal as="p" className="t-body" style={{ color: 'var(--ink-soft)', marginTop: '1.25rem', maxWidth: '52ch' }}>
          {t('volunteer.submit_section.sub_a')} <strong>{t('volunteer.submit_section.sub_strong')}</strong>{t('volunteer.submit_section.sub_b')}
        </Reveal>

        <Reveal style={{ display: 'block', marginTop: '2rem' }}>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link className="btn btn--rose" to="/find">{t('volunteer.submit_section.cta_browse')}</Link>
            <a className="btn btn--ghost" href="https://github.com/delacrixmorgan/whoadunit-www/issues" target="_blank" rel="noopener noreferrer">{t('volunteer.submit_section.cta_issues')}</a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function PhilosophySection({ t }) {
  const points = t('volunteer.phil_points')
  const cards = t('volunteer.licence_cards')
  return (
    <section className="v-section v-section--white" id="philosophy">
      <DecoBlob tone="gold" size={400} opacity={0.12} top={-120} right={-100} />
      <DecoBlob tone="rose" size={280} opacity={0.14} bottom={-80} left="4%" />
      <div className="section-inner">
        <p className="t-label" style={{ color: 'var(--gold)', marginBottom: '1rem' }}>{t('volunteer.philosophy_section.eyebrow')}</p>
        <Reveal as="h2" className="t-headline">
          {t('volunteer.philosophy_section.title_lead')}<br /><span className="kw-gold">{t('volunteer.philosophy_section.title_kw')}</span>
        </Reveal>
        <Reveal as="p" className="t-body" style={{ color: 'var(--ink-soft)', marginTop: '1.25rem' }}>
          {t('volunteer.philosophy_section.sub')}
        </Reveal>

        <Reveal className="phil-layout" style={{ marginTop: '3rem' }}>
          <div className="phil-points">
            {points.map((p) => (
              <div key={p.title} className={`phil-point phil-point--${p.tone}`}>
                <div className="phil-point__icon" aria-hidden="true">{p.icon}</div>
                <div>
                  <div className="phil-point__title">{p.title}</div>
                  <div className="phil-point__body">{p.body}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="ann-gold">
              <div className="ann-gold__num">{cards[0].eyebrow}</div>
              <div className="ann-gold__title">{cards[0].title}</div>
              <p className="ann-gold__body">{cards[0].body}</p>
              <a className="ann-gold__cta" href={cards[0].href} target="_blank" rel="noopener noreferrer">
                {cards[0].cta}
                <span className="ann-gold__cta-arrow" aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="ann-paper">
              <div className="ann-paper__topbar" />
              <div className="ann-paper__num">{cards[1].eyebrow}</div>
              <div className="ann-paper__title">{cards[1].title}</div>
              <p className="ann-paper__body">{cards[1].body}</p>
              <a className="ann-paper__cta" href={cards[1].href} target="_blank" rel="noopener noreferrer">
                {cards[1].cta}
                <span className="ann-paper__cta-arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function FinalCta({ t }) {
  return (
    <section className="v-section v-section--gold">
      <div className="section-inner">
        <Reveal style={{ display: 'block' }}>
          <div style={{ background: 'var(--gold)', borderRadius: 'var(--r-card)', padding: '3rem 3.5rem', maxWidth: 720 }}>
            <div style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', fontWeight: 800, color: 'var(--ink)', letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: '1rem' }}>
              {t('volunteer.final_cta.title_lead')}<br />{t('volunteer.final_cta.title_kw')}
            </div>
            <p style={{ fontSize: '1rem', color: 'rgba(26,23,20,0.7)', lineHeight: 1.65, maxWidth: '46ch', marginBottom: '2rem' }}>
              {t('volunteer.final_cta.body')}
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link className="btn btn--rose" to="/find">{t('volunteer.final_cta.cta')}</Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
