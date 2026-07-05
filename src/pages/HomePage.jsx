import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useRepresentatives } from '../hooks/useRepresentatives.js'
import { groupSearch, getRandomTips } from '../lib/search.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import { useLanguage, useT, makeT } from '../i18n/LanguageContext.jsx'
import { buildTemplates, segmentsToPlainText } from '../lib/emailTemplates.js'
import StepPill from '../components/StepPill.jsx'
import RepCard from '../components/RepCard.jsx'
import ExplainerPanel from '../components/ExplainerPanel.jsx'
import StatBlock from '../components/StatBlock.jsx'
import DecoBlob from '../components/DecoBlob.jsx'
import Reveal from '../components/Reveal.jsx'
import CopyButton from '../components/CopyButton.jsx'
import TemplateLangToggle from '../components/TemplateLangToggle.jsx'

const SUGGESTION_LIMIT = 6

export default function HomePage() {
  const { seats, loading } = useRepresentatives()
  const [params, setParams] = useSearchParams()
  const t = useT()

  usePageMeta({ title: t('meta.home_title'), description: t('meta.home_desc') })

  const [query, setQuery] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const dropdownRef = useRef(null)

  const seatCode = params.get('seat')
  const selectedSeat = useMemo(
    () => seats.find((s) => s.federalSeatCode === seatCode) || null,
    [seats, seatCode],
  )

  const tips = useMemo(() => getRandomTips(seats), [seats])

  const suggestions = useMemo(() => {
    if (!query.trim()) return []
    return groupSearch(seats, query).slice(0, SUGGESTION_LIMIT)
  }, [seats, query])

  useEffect(() => {
    const handler = (e) => {
      if (!dropdownRef.current?.contains(e.target)) setShowSuggestions(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  useEffect(() => {
    if (!seatCode || loading) return
    const el = document.getElementById('s2')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [seatCode, loading])

  const handleSelect = (code) => {
    setParams({ seat: code }, { replace: false })
    setShowSuggestions(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (suggestions[0]) handleSelect(suggestions[0].seat.federalSeatCode)
  }

  const handleTip = (tip) => {
    setQuery(tip)
    setShowSuggestions(false)
    const hits = groupSearch(seats, tip)
    if (hits[0]) handleSelect(hits[0].seat.federalSeatCode)
  }

  return (
    <>
      <Step1Search
        query={query}
        onQueryChange={(v) => { setQuery(v); setShowSuggestions(true) }}
        onSubmit={handleSubmit}
        onSelect={handleSelect}
        onTip={handleTip}
        onFocus={() => setShowSuggestions(true)}
        suggestions={suggestions}
        showSuggestions={showSuggestions}
        dropdownRef={dropdownRef}
        tips={tips}
        t={t}
      />

      {selectedSeat && (
        <>
          <SectionDivider seat={selectedSeat} t={t} />
          <Step2Mp seat={selectedSeat} t={t} />
          <Step3Aduns seat={selectedSeat} t={t} />
          <Step4Contact seat={selectedSeat} t={t} />
          <Step5Share seat={selectedSeat} t={t} />
        </>
      )}

    </>
  )
}

function Step1Search({
  query, onQueryChange, onSubmit, onSelect, onTip, onFocus,
  suggestions, showSuggestions, dropdownRef, tips, t,
}) {
  return (
    <section className="step-search" id="s1">
      <DecoBlob tone="rose" size={520} opacity={0.18} top={-200} right={-100} />
      <DecoBlob tone="gold" size={280} opacity={0.16} bottom={-80} left="6%" />

      <StepPill tone="rose" num={1}>{t('home.step1')}</StepPill>

      <h1 className="t-display" style={{ marginTop: '1.5rem' }}>
        {t('home.title_lead')}
        <br />
        <span className="kw-rose">{t('home.title_kw')}</span>
      </h1>
      <p className="page-hero__sub" style={{ marginTop: '1.5rem' }}>{t('home.sub')}</p>

      <form className="search-rose" onSubmit={onSubmit} ref={dropdownRef}>
        <label htmlFor="home-search" className="sr-only">{t('search.placeholder')}</label>
        <div className="search-rose__form">
          <div className="search-rose__wrap">
            <SearchIcon className="search-rose__icon" />
            <input
              id="home-search"
              type="text"
              className="search-rose__input"
              placeholder={t('search.placeholder')}
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              onFocus={onFocus}
              autoComplete="off"
            />
          </div>
          <button type="submit" className="search-rose__btn">{t('search.button')}</button>
        </div>

        {showSuggestions && suggestions.length > 0 && (
          <div className="search-dropdown" role="listbox">
            {suggestions.map(({ seat }) => (
              <button
                key={seat.federalSeatCode}
                type="button"
                role="option"
                aria-selected="false"
                className="search-suggestion"
                onClick={() => onSelect(seat.federalSeatCode)}
              >
                <span className="search-suggestion__code">{seat.federalSeatCode}</span>
                <strong>{seat.federalSeatName}</strong>
                <span className="search-suggestion__meta"> · {seat.state}</span>
              </button>
            ))}
          </div>
        )}
        {showSuggestions && query.trim() && suggestions.length === 0 && (
          <div className="search-dropdown">
            <div className="search-suggestion__empty">{t('search.no_results_body')}</div>
          </div>
        )}
      </form>

      {tips.length > 0 && (
        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <span className="t-label" style={{ color: 'var(--ink-faint)' }}>{t('search.quick_label')}:</span>
          {tips.map((tip, i) => (
            <button
              key={tip}
              type="button"
              className="prompt-tip"
              style={{ '--tip-i': i }}
              onClick={() => onTip(tip)}
            >{tip}</button>
          ))}
        </div>
      )}
    </section>
  )
}

function SearchIcon({ className }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  )
}

function SectionDivider({ seat, t }) {
  return (
    <div className="section-divider">
      <div className="section-divider__num" style={{ background: 'var(--gold-light)' }}>📍</div>
      <div>
        <div className="section-divider__text">
          {t('home.section_divider.showing_for')} <strong>{seat.federalSeatName}</strong>
        </div>
        <div className="section-divider__sub">
          {seat.federalSeatCode} · {seat.state}
        </div>
      </div>
    </div>
  )
}

function Step2Mp({ seat, t }) {
  return (
    <section className="step-section step-section--leaf" id="s2">
      <DecoBlob tone="leaf" size={500} opacity={0.14} top={-180} right={-100} />
      <div className="section-inner">
        <StepPill tone="leaf" num={2}>{t('home.step2')}</StepPill>
        <Reveal>
          <h2 className="t-headline" style={{ marginTop: '1.5rem' }}>
            {t('home.step2_mp.headline_lead')}<br />
            <span className="kw-leaf">{t('home.step2_mp.headline_kw')}</span>
          </h2>
        </Reveal>

        <div style={{ marginTop: '2rem' }}>
          {seat.mp ? (
            <Reveal>
              <Link
                to={`/representative/2022/${seat.mp.federalSeatCode}`}
                className="rep-card-link"
              >
                <RepCard person={seat.mp} kind="mp" />
              </Link>
            </Reveal>
          ) : (
            <p className="contact-row__missing" style={{ background: 'white', padding: '1.5rem', borderRadius: 'var(--r-card)' }}>
              {t('common.not_available')}
            </p>
          )}
        </div>

        <Reveal delay={1} style={{ display: 'block', marginTop: '1.75rem' }}>
          <ExplainerPanel
            question={t('home.step2_mp.explainer_q')}
            answer={t('home.step2_mp.explainer_a')}
            chips={t('home.step2_mp.chips')}
          />
        </Reveal>

        <Reveal delay={2} style={{ display: 'block', marginTop: '2rem', maxWidth: 480 }}>
          <StatBlock
            tone="gold"
            label={t('home.step2_mp.stat_label')}
            num="222"
            caption={t('home.step2_mp.stat_caption')}
          />
        </Reveal>
      </div>
    </section>
  )
}

function Step3Aduns({ seat, t }) {
  const aduns = seat.aduns || []
  const isFT = aduns.length === 0

  return (
    <section className="step-section step-section--violet" id="s3">
      <DecoBlob tone="violet" size={550} opacity={0.14} top={-200} right={-120} />
      <div className="section-inner">
        <StepPill tone="violet" num={3}>{t('home.step3')}</StepPill>
        <Reveal>
          <h2 className="t-headline" style={{ marginTop: '1.5rem' }}>
            {t('home.step3_aduns.headline_lead')}<br />
            <span className="kw-violet">{t('home.step3_aduns.headline_kw')}</span>
          </h2>
        </Reveal>

        {isFT ? (
          <Reveal delay={1} style={{ display: 'block', marginTop: '2rem' }}>
            <div className="explainer-panel">
              <h3 className="explainer-panel__q">{t('home.step3_aduns.ft_title')}</h3>
              <p className="explainer-panel__a">
                {t('home.step3_aduns.ft_body')(seat.federalSeatName)}
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="adun-row" style={{ marginTop: '2rem' }}>
            {aduns.map((adun, i) => (
              <Reveal
                key={`${adun.federalSeatCode}-${adun.stateSeatCode}`}
                delay={Math.min(i + 1, 3)}
                style={{ display: 'block', flex: '1 1 280px' }}
              >
                <Link
                  to={`/representative/2022/${adun.federalSeatCode}/${adun.stateSeatCode}`}
                  className="rep-card-link"
                >
                  <RepCard person={adun} kind="adun" />
                </Link>
              </Reveal>
            ))}
          </div>
        )}

        <Reveal delay={2} style={{ display: 'block', marginTop: '1.75rem' }}>
          <ExplainerPanel
            question={t('home.step3_aduns.explainer_q')}
            answer={t('home.step3_aduns.explainer_a')}
            chips={t('home.step3_aduns.chips')}
          />
        </Reveal>

      </div>
    </section>
  )
}

function Step4Contact({ seat, t }) {
  return (
    <section className="step-section step-section--gold" id="s4">
      <DecoBlob tone="gold" size={500} opacity={0.14} top={-180} right={-100} />
      <div className="section-inner section-inner--wide">
        <StepPill tone="gold" num={4}>{t('home.step4')}</StepPill>
        <Reveal>
          <h2 className="t-headline" style={{ marginTop: '1.5rem' }}>
            {t('home.step4_contact.headline_lead')} <span className="kw-gold">{t('home.step4_contact.headline_kw')}</span>
          </h2>
        </Reveal>
        <Reveal delay={1}>
          <p className="t-body" style={{ color: 'var(--ink-soft)', margin: '1rem 0 2rem' }}>
            {t('home.step4_contact.sub')}
          </p>
        </Reveal>

        <Reveal delay={2} style={{ display: 'block', marginTop: '1.5rem' }}>
          <EmailTemplateMerged seat={seat} t={t} />
        </Reveal>
      </div>
    </section>
  )
}

function Step5Share({ seat, t }) {
  const shareUrl = 'https://dontsaybojio.com/whoadunit'
  const hasAdun = (seat.aduns?.length ?? 0) > 0
  const shareKey = hasAdun ? 'home.step5_share.share_text' : 'home.step5_share.share_text_ft'
  const shareText = t(shareKey)(seat.federalSeatName)

  const canNativeShare = typeof navigator !== 'undefined' && !!navigator.share

  const handleWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const handleNativeShare = async () => {
    try {
      await navigator.share({ title: 'Whoadunit', text: shareText, url: shareUrl })
    } catch (_) {
      /* user cancelled (AbortError) or share failed; silently no-op */
    }
  }

  return (
    <section className="step-section step-section--paper" id="s5">
      <div className="section-inner">
        <StepPill tone="rose" num={5}>{t('home.step5')}</StepPill>
        <Reveal style={{ display: 'block', marginTop: '2rem' }}>
          <div className="share-card">
            <span className="share-card__blob" aria-hidden="true" />
            <h3>{t('home.step5_share.card_title_lead')}<br />{t('home.step5_share.card_title_kw')}</h3>
            <p>{t('home.step5_share.card_body')}</p>
            <div className="share-card__btns">
              <button type="button" className="btn btn--white" onClick={handleWhatsApp}>
                {t('home.step5_share.whatsapp_btn')}
              </button>
              {canNativeShare ? (
                <button type="button" className="btn btn--ghost-white" onClick={handleNativeShare}>
                  {t('home.step5_share.native_share_btn')}
                </button>
              ) : (
                <CopyButton
                  value={shareUrl}
                  label={t('home.step5_share.copy_link')}
                  copiedLabel={t('home.step5_share.copy_link_copied')}
                />
              )}
            </div>
          </div>
        </Reveal>

        <Reveal delay={1} style={{ display: 'block', marginTop: '3rem' }}>
          <p className="t-label" style={{ color: 'var(--ink-faint)', marginBottom: '1rem' }}>{t('home.step5_share.deeper_label')}</p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link className="btn btn--ghost" to="/learn">{t('home.step5_share.cta_learn')}</Link>
            <Link className="btn btn--ghost" to="/volunteer">{t('home.step5_share.cta_volunteer')}</Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function EmailTemplateMerged({ seat, t }) {
  const seatName = `${seat?.federalSeatCode ?? ''} ${seat?.federalSeatName ?? ''}`.trim()
  // Template language scoped to this preview, defaulting to the site language.
  const { lang } = useLanguage()
  const [tplLang, setTplLang] = useState(lang)
  const tt = useMemo(() => makeT(tplLang), [tplLang])
  const templates = useMemo(
    () => buildTemplates('mp', tt, '[Representative Name]', seatName),
    [tt, seatName],
  )
  const [activeId, setActiveId] = useState(templates[0].id)
  const [fading, setFading] = useState(false)
  const [displayId, setDisplayId] = useState(templates[0].id)

  const selectTopic = (id) => {
    if (id === activeId) return
    setFading(true)
    setTimeout(() => {
      setDisplayId(id)
      setActiveId(id)
      setFading(false)
    }, 140)
  }

  const tmpl = templates.find((x) => x.id === displayId) || templates[0]
  const activeTmpl = templates.find((x) => x.id === activeId) || templates[0]
  const subject = tmpl.subject()
  const bodySegments = tmpl.body()
  const bodyPlain = segmentsToPlainText(activeTmpl.body())
  const expl = t(`home.template_expl.${tmpl.id}`)

  return (
    <div className="etm-grid" aria-label={t('representative.templates_section.eyebrow_mp')}>
      {/* LEFT: Email compose window */}
      <div className="etm-card">
        <div className="etm-chrome">
          <div className="etm-chrome__dots">
            <span className="etm-chrome__dot" />
            <span className="etm-chrome__dot" />
            <span className="etm-chrome__dot" />
          </div>
          <span className="etm-chrome__title">{t('representative.templates_section.new_message')}</span>
          <TemplateLangToggle lang={tplLang} setLang={setTplLang} />
        </div>

        <div className="etm-fields">
          <div className="etm-field">
            <span className="etm-field__key">{t('representative.templates_section.from')}</span>
            <span className="etm-field__val"><span className="etm-ph">[your email]</span></span>
          </div>
          <div className="etm-field">
            <span className="etm-field__key">{t('representative.templates_section.subject')}</span>
            <span className="etm-field__val etm-field__val--subject">{subject}</span>
          </div>
        </div>

        <div className={`etm-body${fading ? ' etm-body--fading' : ''}`}>
          {bodySegments.map((seg, i) =>
            seg.t === 'slot'
              ? <span key={i} className="etm-ph">[{seg.label}]</span>
              : <span key={i} style={{ whiteSpace: 'pre-wrap' }}>{seg.v}</span>
          )}
        </div>

        <div className="etm-copy-section">
          <span className="etm-copy-hint">{t('emailTemplates.hint_copy')}</span>
          <CopyButton
            value={bodyPlain}
            label={t('representative.templates_section.copy_btn')}
            copiedLabel={t('representative.templates_section.copied')}
            className="etm-copy-btn"
          />
        </div>
      </div>

      {/* RIGHT: Sidebar */}
      <div className="etm-sidebar">
        <div className="etm-topic-list">
          <div className="etm-topic-list__label">{t('emailTemplates.home_choose_topic')}</div>
          <div className="etm-topic-list__items">
            {templates.map((tmpl) => (
              <button
                key={tmpl.id}
                type="button"
                className={`etm-topic-btn${tmpl.id === activeId ? ' etm-topic-btn--active' : ''}`}
                onClick={() => selectTopic(tmpl.id)}
                aria-pressed={tmpl.id === activeId}
              >
                <div className="etm-topic-btn__emoji">{tmpl.emoji}</div>
                <div className="etm-topic-btn__info">
                  <div className="etm-topic-btn__name">{tmpl.topic}</div>
                  <div className="etm-topic-btn__hint">{tmpl.hint}</div>
                </div>
                <span className="etm-topic-btn__chevron">→</span>
              </button>
            ))}
          </div>
        </div>

        <div className={`etm-explainer${fading ? ' etm-explainer--fading' : ''}`}>
          <div className="etm-explainer__head">
            <div className="etm-explainer__eyebrow">{t('emailTemplates.home_about_template')}</div>
            <div className="etm-explainer__title">{expl.title}</div>
          </div>
          <div className="etm-explainer__body">
            <p className="etm-explainer__desc">{expl.desc}</p>
            <div className="etm-tips">
              {expl.tips.map((tip, i) => (
                <div key={i} className="etm-tip">
                  <div className="etm-tip__icon">{tip.icon}</div>
                  <p className="etm-tip__text"><strong>{tip.strong}</strong>{tip.rest}</p>
                </div>
              ))}
            </div>
            {expl.boxes.map((box, i) => (
              <div key={i} className="etm-outline-box">
                <div className="etm-outline-box__label">{box.label}</div>
                <p className="etm-outline-box__text">{box.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
