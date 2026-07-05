import { useCallback, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useRepresentatives } from '../hooks/useRepresentatives.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import { useLanguage, useT, makeT } from '../i18n/LanguageContext.jsx'
import DecoBlob from '../components/DecoBlob.jsx'
import ContactCard from '../components/ContactCard.jsx'
import TemplateLangToggle from '../components/TemplateLangToggle.jsx'
import { buildTemplates } from '../lib/emailTemplates.js'

// Web Share API support (native share sheet on mobile; falls back to mailto elsewhere)
const canNativeShare = typeof navigator !== 'undefined' && !!navigator.share

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function RepresentativePage() {
  const t = useT()
  const { year, federalSeatCode, stateSeatCode } = useParams()
  const { seats, loading, error } = useRepresentatives()
  const isAdun = !!stateSeatCode

  const seat = useMemo(
    () => seats.find((s) => s.federalSeatCode === federalSeatCode),
    [seats, federalSeatCode],
  )

  const person = useMemo(() => {
    if (!seat) return null
    if (isAdun) return seat.aduns?.find((a) => a.stateSeatCode === stateSeatCode) ?? null
    return seat.mp ?? null
  }, [seat, isAdun, stateSeatCode])

  const kind = isAdun ? 'adun' : 'mp'

  const structuredData = person ? {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.name,
    jobTitle: isAdun ? 'State Assemblyman (ADUN)' : 'Member of Parliament (MP)',
    memberOf: {
      '@type': 'GovernmentOrganization',
      name: isAdun ? 'Dewan Undangan Negeri' : 'Dewan Rakyat',
    },
    affiliation: person.party ? {
      '@type': 'Organization',
      name: person.party,
    } : undefined,
    email: person.email || undefined,
    telephone: person.phoneNumber || undefined,
    url: typeof window !== 'undefined' ? window.location.href : undefined,
    areaServed: {
      '@type': 'AdministrativeArea',
      name: isAdun
        ? `${stateSeatCode} ${person.stateSeatName}, ${person.state}`
        : `${federalSeatCode} ${person.federalSeatName}, ${person.state}`,
    },
    description: person
      ? t('representative.meta_desc')(
          person.name,
          isAdun ? t('roles.adun') : t('roles.mp_long'),
          isAdun ? `${stateSeatCode} ${person.stateSeatName}` : `${federalSeatCode} ${person.federalSeatName}`,
          person.state,
        )
      : undefined,
  } : undefined

  usePageMeta({
    title: person
      ? t('representative.meta_title')(
          person.name,
          isAdun ? t('roles.adun') : t('roles.mp'),
          isAdun ? `${stateSeatCode} ${person.stateSeatName}` : `${federalSeatCode} ${person.federalSeatName}`,
        )
      : t('meta.rep_title_fallback'),
    description: person
      ? t('representative.meta_desc')(
          person.name,
          isAdun ? t('roles.adun') : t('roles.mp_long'),
          isAdun ? `${stateSeatCode} ${person.stateSeatName}` : `${federalSeatCode} ${person.federalSeatName}`,
          person.state,
        )
      : t('meta.rep_desc_fallback'),
    structuredData,
  })

  if (loading) {
    return <div className="empty-state"><p className="empty-state__title">{t('common.loading')}</p></div>
  }
  if (error) {
    return (
      <div className="empty-state">
        <div className="empty-state__icon">⚠️</div>
        <p className="empty-state__title">{t('common.error')}</p>
        <p className="empty-state__body">{error}</p>
      </div>
    )
  }
  if (!seat || !person) {
    return (
      <div className="empty-state">
        <div className="empty-state__icon">🔍</div>
        <p className="empty-state__title">{t('representative.not_found_title')}</p>
        <p className="empty-state__body">{t('representative.not_found_body')}</p>
        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/find" className="btn btn--rose">{t('representative.search_again')}</Link>
          <Link to="/" className="btn btn--ghost">{t('representative.back_home')}</Link>
        </div>
      </div>
    )
  }

  return (
    <>
      <Hero person={person} kind={kind} seat={seat} year={year} t={t} />
      <SectionContact person={person} kind={kind} t={t} />
      <SectionTemplates person={person} kind={kind} seat={seat} t={t} />
      <SectionRelated person={person} kind={kind} seat={seat} year={year} t={t} />
    </>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero({ person, kind, seat, t }) {
  const isAdun = kind === 'adun'
  const tone = isAdun ? 'violet' : 'leaf'
  const bgVar = isAdun ? 'var(--violet-light)' : 'var(--leaf-light)'
  const roleLabel = isAdun ? t('representative.role_adun') : t('representative.role_mp')
  const roleInitial = isAdun ? (person.stateSeatCode || 'N') : 'MP'
  const seatLabel = isAdun
    ? `${person.stateSeatCode} ${person.stateSeatName}`
    : `${seat.federalSeatCode} ${seat.federalSeatName}`

  const nameParts = (person.name || '').trim().split(' ')
  const nameFirst = nameParts.slice(0, -1).join(' ')
  const nameLast = nameParts[nameParts.length - 1]

  return (
    <section
      className="rep-hero"
      style={{ background: bgVar, paddingTop: 'clamp(7rem, 12vw, 11rem)', paddingBottom: 'clamp(3rem, 6vw, 5rem)', position: 'relative', overflow: 'hidden' }}
    >
      <DecoBlob tone={tone} size={520} opacity={0.09} top={-200} right={-150} />
      <DecoBlob tone={tone} size={280} opacity={0.10} bottom={-100} left="5%" />

      <div className="rep-hero__inner">
        {/* Role pill */}
        <div className={`rep-role-pill rep-role-pill--${tone}`}>
          <span className={`rep-role-pill__dot rep-role-pill__dot--${tone}`}>{roleInitial}</span>
          <span className="rep-role-pill__text">{roleLabel}</span>
        </div>

        {/* Name */}
        <h1 className="rep-hero__name">
          {nameFirst && <>{nameFirst}<br /></>}
          <span style={{ color: `var(--${tone})` }}>{nameLast}</span>
        </h1>

        {/* Chips */}
        <div className="rep-hero__chips">
          <span className={`rep-chip rep-chip--party rep-chip--${tone}`}>{person.party}</span>
          <span className="rep-chip rep-chip--seat">{seatLabel}</span>
        </div>

        {/* Scorecard */}
        <ScorecardRing person={person} t={t} />
      </div>
    </section>
  )
}

// ─── Scorecard ring ───────────────────────────────────────────────────────────

function ScorecardRing({ person, t }) {
  const FIELDS = [
    { key: 'email',       labelKey: 'email' },
    { key: 'phoneNumber', labelKey: 'phone' },
    { key: 'address',     labelKey: 'service_centre' },
    { key: 'facebook',    labelKey: 'facebook' },
    { key: 'twitter',     labelKey: 'twitter' },
    { key: 'instagram',   labelKey: 'instagram' },
    { key: 'website',     labelKey: 'website' },
  ]

  const isFilled = (key) => {
    const v = person[key]
    if (Array.isArray(v)) return v.length > 0
    return v && String(v).trim() !== ''
  }

  const results = FIELDS.map((f) => ({
    label: t(`representative.scorecard.fields.${f.labelKey}`),
    done: isFilled(f.key) || (f.checkAlt ? isFilled(f.checkAlt) : false),
  }))
  const doneCount = results.filter((r) => r.done).length
  const pct = Math.round((doneCount / FIELDS.length) * 100)

  // SVG ring: r=26, circumference ≈ 163
  const CIRC = 163
  const offset = CIRC - (pct / 100) * CIRC

  return (
    <div className="scorecard">
      <div className="scorecard__ring" aria-hidden="true">
        <svg width="64" height="64" viewBox="0 0 64 64" style={{ transform: 'rotate(-90deg)' }}>
          <circle className="scorecard__ring-track" cx="32" cy="32" r="26" />
          <circle
            className="scorecard__ring-fill"
            cx="32" cy="32" r="26"
            style={{ strokeDashoffset: offset }}
          />
        </svg>
        <div className="scorecard__ring-label">{pct}%</div>
      </div>
      <div className="scorecard__text">
        <div className="scorecard__pct">{t('representative.scorecard.profile_pct')(pct)}</div>
        <div className="scorecard__sub">{t('representative.scorecard.sub')(doneCount, FIELDS.length)}</div>
        <div className="scorecard__fields">
          {results.map((r) => (
            <span key={r.label} className={`scorecard__tag scorecard__tag--${r.done ? 'done' : 'missing'}`}>
              {r.done ? '✓' : '✗'} {r.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Contact section ──────────────────────────────────────────────────────────

function SectionContact({ person, kind, t }) {
  const isAdun = kind === 'adun'
  const tone = isAdun ? 'violet' : 'leaf'
  const [showModal, setShowModal] = useState(false)

  return (
    <section className="rep-section rep-section--paper">
      <div className="rep-sec-inner">
        <p className={`rep-eyebrow rep-eyebrow--${tone}`}>{t('representative.contact_section.eyebrow')}</p>
        <h2 className="rep-sec-title">
          {t('representative.contact_section.reach_lead')} <span style={{ color: `var(--${tone})` }}>{person.name}.</span>
        </h2>
        <p className="rep-sec-sub">
          {isAdun
            ? t('representative.contact_section.sub_adun')
            : t('representative.contact_section.sub_mp')}
        </p>

        <ContactCard person={person} kind={kind} asLink={false} />

        <button className="suggest-btn" onClick={() => setShowModal(true)}>
          <span>✏️</span>
          <span>{t('representative.contact_section.suggest_cta')}</span>
        </button>

        {showModal && (
          <SuggestModal
            person={person}
            kind={kind}
            onClose={() => setShowModal(false)}
            t={t}
          />
        )}
      </div>
    </section>
  )
}

// ─── Suggest correction modal ─────────────────────────────────────────────────

function SuggestModal({ person, kind, onClose, t }) {
  const FEEDBACK_EMAIL = 'whoadunit@dontsaybojio.com'

  const [field, setField] = useState('')
  const [suggestedValue, setSuggestedValue] = useState('')
  const [source, setSource] = useState('')
  const [yourEmail, setYourEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const formRef = useRef(null)

  const editableFields = t('representative.editable_fields')

  const seatLabel = kind === 'adun'
    ? `${person.stateSeatCode} ${person.stateSeatName}`
    : `${person.federalSeatCode ?? ''} ${person.federalSeatName ?? ''}`

  const fieldLabel = editableFields.find((f) => f.value === field)?.label ?? field
  const titleRaw = `[Correction] ${person.name} — ${fieldLabel}`

  const handleGithub = () => {
    if (!formRef.current?.reportValidity()) return

    const body =
      `## Correction suggestion\n\n` +
      `**Representative:** ${person.name}\n` +
      `**Seat:** ${seatLabel}\n` +
      `**Field:** ${fieldLabel}\n` +
      `**Suggested value:** ${suggestedValue}\n` +
      (source ? `**Source / evidence:** ${source}\n` : '') +
      (yourEmail ? `**Submitted by:** ${yourEmail}\n` : '') +
      `\n---\n_Submitted via Whoadunit representative page._`
    const githubUrl = `https://github.com/delacrixmorgan/whoadunit-www/issues/new?title=${encodeURIComponent(titleRaw)}&body=${encodeURIComponent(body)}`
    window.open(githubUrl, '_blank', 'noopener,noreferrer')
    setSubmitted(true)
  }

  const handleEmail = async (e) => {
    e.preventDefault()

    const body =
      `Correction suggestion\n\n` +
      `Representative: ${person.name}\n` +
      `Seat: ${seatLabel}\n` +
      `Field: ${fieldLabel}\n` +
      `Suggested value: ${suggestedValue}\n` +
      (source ? `Source / evidence: ${source}\n` : '') +
      (yourEmail ? `Submitted by: ${yourEmail}\n` : '') +
      `\n---\nSubmitted via Whoadunit representative page.`

    if (canNativeShare) {
      try {
        // Web Share has no recipient field — prepend it into the text.
        await navigator.share({ title: titleRaw, text: `To: ${FEEDBACK_EMAIL}\n\n${body}` })
        setSubmitted(true)
      } catch (_) {
        /* cancelled/failed — leave form open so the user can retry */
      }
      return
    }

    const mailtoUrl = `mailto:${FEEDBACK_EMAIL}?subject=${encodeURIComponent(titleRaw)}&body=${encodeURIComponent(body)}`
    window.location.href = mailtoUrl
    setSubmitted(true)
  }

  return (
    <div className="suggest-modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="suggest-modal" role="dialog" aria-modal="true" aria-labelledby="suggest-modal-title">
        <div className="suggest-modal__header">
          <h3 id="suggest-modal-title" className="suggest-modal__title">{t('representative.suggest_modal.title')}</h3>
          <button className="suggest-modal__close" onClick={onClose} aria-label={t('representative.suggest_modal.close_aria')}>✕</button>
        </div>

        {submitted ? (
          <div className="suggest-modal__success">
            <div className="suggest-modal__success-icon">✓</div>
            <p className="suggest-modal__success-title">{t('representative.suggest_modal.success_title')}</p>
            <p className="suggest-modal__success-body">
              {t('representative.suggest_modal.success_body')}
            </p>
            <button className="suggest-modal__done-btn" onClick={onClose}>{t('representative.suggest_modal.done')}</button>
          </div>
        ) : (
          <form ref={formRef} className="suggest-modal__form" onSubmit={handleEmail}>
            <div className="suggest-modal__rep-badge">
              <span className="suggest-modal__rep-name">{person.name}</span>
              <span className="suggest-modal__rep-seat">{seatLabel}</span>
            </div>

            <div className="suggest-modal__group">
              <label className="suggest-modal__label" htmlFor="suggest-field">{t('representative.suggest_modal.label_field')}</label>
              <select
                id="suggest-field"
                className="suggest-modal__select"
                value={field}
                onChange={(e) => setField(e.target.value)}
                required
              >
                <option value="">{t('representative.suggest_modal.select_placeholder')}</option>
                {editableFields.map((f) => (
                  <option key={f.value} value={f.value}>{f.label}</option>
                ))}
              </select>
            </div>

            <div className="suggest-modal__group">
              <label className="suggest-modal__label" htmlFor="suggest-value">{t('representative.suggest_modal.label_value')}</label>
              <input
                id="suggest-value"
                type="text"
                className="suggest-modal__input"
                placeholder={t('representative.suggest_modal.placeholder_value')}
                value={suggestedValue}
                onChange={(e) => setSuggestedValue(e.target.value)}
                required
              />
            </div>

            <div className="suggest-modal__group">
              <label className="suggest-modal__label" htmlFor="suggest-source">{t('representative.suggest_modal.label_source')} <span className="suggest-modal__optional">{t('representative.suggest_modal.optional')}</span></label>
              <input
                id="suggest-source"
                type="text"
                className="suggest-modal__input"
                placeholder={t('representative.suggest_modal.placeholder_source')}
                value={source}
                onChange={(e) => setSource(e.target.value)}
              />
            </div>

            <div className="suggest-modal__group">
              <label className="suggest-modal__label" htmlFor="suggest-email">{t('representative.suggest_modal.label_email')} <span className="suggest-modal__optional">{t('representative.suggest_modal.optional')}</span></label>
              <input
                id="suggest-email"
                type="email"
                className="suggest-modal__input"
                placeholder={t('representative.suggest_modal.placeholder_email')}
                value={yourEmail}
                onChange={(e) => setYourEmail(e.target.value)}
              />
            </div>

            <div className="suggest-modal__footer">
              <button type="button" className="suggest-modal__github-btn" onClick={handleGithub}>{t('representative.suggest_modal.open_github')}</button>
              <button type="submit" className="suggest-modal__submit-btn">{t('representative.suggest_modal.send_email')}</button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

// ─── Templates section ────────────────────────────────────────────────────────

function SectionTemplates({ person, kind, seat, t }) {
  const isAdun = kind === 'adun'
  const tone = isAdun ? 'violet' : 'leaf'
  const seatName = isAdun ? person.stateSeatName : seat.federalSeatName
  const repEmail = person.email || ''
  const bgVar = isAdun ? 'var(--violet-light)' : 'var(--leaf-light)'
  const eyebrow = isAdun
    ? t('representative.templates_section.eyebrow_adun')
    : t('representative.templates_section.eyebrow_mp')

  // Template language is scoped to this widget — defaults to the site language
  // but can be toggled independently so the reader can compose the email in the
  // recipient's preferred language.
  const { lang } = useLanguage()
  const [tplLang, setTplLang] = useState(lang)
  const tt = useMemo(() => makeT(tplLang), [tplLang])

  const templates = useMemo(
    () => buildTemplates(isAdun ? 'adun' : 'mp', tt, person.name, seatName),
    [isAdun, tt, person.name, seatName],
  )

  const [activeId, setActiveId] = useState(templates[0].id)
  // slotValues keyed as `topicId:slotIndex`
  const [slotValues, setSlotValues] = useState({})
  // Track body fading transition
  const [fading, setFading] = useState(false)
  const [copied, setCopied] = useState(false)
  const copyTimer = useRef(null)

  const currentTemplate = templates.find((tmpl) => tmpl.id === activeId) || templates[0]
  const bodySegments = currentTemplate.body()
  const subject = currentTemplate.subject()

  const slotKey = (id, idx) => `${id}:${idx}`

  const buildPlainBody = useCallback((id, segs, vals) => {
    return segs.map((seg, idx) => {
      if (seg.t === 'text') return seg.v
      return vals[slotKey(id, idx)] || `[${seg.label}]`
    }).join('')
  }, [])

  const plainBody = buildPlainBody(activeId, bodySegments, slotValues)
  const mailtoHref = repEmail
    ? `mailto:${repEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(plainBody)}`
    : '#'

  function handleTopicSelect(id) {
    if (id === activeId) return
    setFading(true)
    setTimeout(() => {
      setActiveId(id)
      setFading(false)
    }, 130)
  }

  function handleSlotChange(idx, value) {
    setSlotValues((prev) => {
      const next = { ...prev }
      if (value) {
        next[slotKey(activeId, idx)] = value
      } else {
        delete next[slotKey(activeId, idx)]
      }
      return next
    })
  }

  function handleCopy() {
    navigator.clipboard.writeText(plainBody).then(() => {
      setCopied(true)
      clearTimeout(copyTimer.current)
      copyTimer.current = setTimeout(() => setCopied(false), 2000)
    }).catch(() => {})
  }

  async function handleShareEmail() {
    // Web Share has no recipient field — prepend it into the text.
    const text = repEmail ? `To: ${repEmail}\n\n${plainBody}` : plainBody
    try {
      await navigator.share({ title: subject, text })
    } catch (_) {
      /* user cancelled (AbortError) or share failed; silently no-op */
    }
  }

  return (
    <section className="rep-section" style={{ background: bgVar }}>
      <div className="rep-sec-inner">
        <p className={`rep-eyebrow rep-eyebrow--${tone}`}>{eyebrow}</p>
        <h2 className="rep-sec-title">
          {t('representative.templates_section.title_lead')} <span style={{ color: `var(--${tone})` }}>{t('representative.templates_section.title_kw')}</span>
        </h2>
        <p className="rep-sec-sub">
          {isAdun
            ? t('representative.templates_section.sub_adun')
            : t('representative.templates_section.sub_mp')}
        </p>

        <div className={`etm-grid etm-grid--${tone}`}>
          {/* ── Left: Email card ── */}
          <div className="etm-card">
            {/* Chrome bar */}
            <div className={`etm-chrome etm-chrome--${tone}`}>
              <div className="etm-chrome__dots">
                <div className="etm-chrome__dot" />
                <div className="etm-chrome__dot" />
                <div className="etm-chrome__dot" />
              </div>
              <span className="etm-chrome__title">{t('representative.templates_section.new_message')}</span>
              <TemplateLangToggle lang={tplLang} setLang={setTplLang} />
            </div>

            {/* Header fields */}
            <div className="etm-fields">
              <div className="etm-field">
                <span className="etm-field__key">{t('representative.templates_section.to')}</span>
                <span className="etm-field__val">
                  {repEmail
                    ? <><strong style={{ color: `var(--${tone})` }}>{repEmail}</strong> <span style={{ color: 'var(--ink-faint)' }}>({person.name})</span></>
                    : <span style={{ color: 'var(--ink-faint)' }}>{t('representative.templates_section.email_not_listed')(person.name)}</span>
                  }
                </span>
              </div>
              <div className="etm-field">
                <span className="etm-field__key">{t('representative.templates_section.from')}</span>
                <span className="etm-field__val" style={{ color: 'var(--ink-faint)' }}>{t('representative.templates_section.from_placeholder')}</span>
              </div>
              <div className="etm-field">
                <span className="etm-field__key">{t('representative.templates_section.subject')}</span>
                <span className="etm-field__val etm-field__val--subject">{subject}</span>
              </div>
            </div>
            {/* Email body with editable slots */}
            <EmailBody
              key={activeId}
              tone={tone}
              segments={bodySegments}
              topicId={activeId}
              slotValues={slotValues}
              fading={fading}
              onSlotChange={handleSlotChange}
            />

            {/* Copy / mailto actions */}
            <div className="etm-copy-section">
              <span className="etm-copy-hint">{t('emailTemplates.hint_copy')}</span>
              <div className="etm-actions">
                <button
                  className={`etm-copy-btn etm-copy-btn--${tone}${copied ? ' is-copied' : ''}`}
                  onClick={handleCopy}
                >
                  {copied
                    ? t('representative.templates_section.copied')
                    : t('representative.templates_section.copy_btn')}
                </button>
                {canNativeShare ? (
                  <button
                    type="button"
                    className={`etm-mailto-btn etm-mailto-btn--${tone}`}
                    onClick={handleShareEmail}
                  >
                    {t('representative.templates_section.open_in_mail')}
                  </button>
                ) : (
                  <a
                    className={`etm-mailto-btn etm-mailto-btn--${tone}`}
                    href={mailtoHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t('representative.templates_section.open_in_mail')}
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* ── Right: Sidebar ── */}
          <div className="etm-sidebar">
            {/* Topic selector */}
            <div className="etm-topics">
              <div className="etm-topics__label">{t('representative.templates_section.choose_topic')}</div>
              <div className="etm-topics__items">
                {templates.map((tmpl) => (
                  <button
                    key={tmpl.id}
                    className={`etm-topic-btn${tmpl.id === activeId ? ` etm-topic-btn--active etm-topic-btn--active-${tone}` : ''}`}
                    onClick={() => handleTopicSelect(tmpl.id)}
                  >
                    <span className={`etm-topic-btn__emoji etm-topic-btn__emoji--${tone}`}>{tmpl.emoji}</span>
                    <span className="etm-topic-btn__name">{tmpl.topic}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Email body with inline-editable slots ────────────────────────────────────

function EmailBody({ tone, segments, topicId, slotValues, fading, onSlotChange }) {
  const slotKey = (idx) => `${topicId}:${idx}`

  return (
    <div className={`etm-body${fading ? ' etm-body--fading' : ''}`}>
      {segments.map((seg, idx) => {
        if (seg.t === 'text') {
          // Split on \n to preserve line breaks
          return seg.v.split('\n').map((line, li, arr) => (
            <span key={`${idx}-${li}`}>
              {line}
              {li < arr.length - 1 && <br />}
            </span>
          ))
        }
        // Slot
        const value = slotValues[slotKey(idx)] || ''
        return (
          <SlotInput
            key={idx}
            tone={tone}
            label={seg.label}
            value={value}
            onChange={(v) => onSlotChange(idx, v)}
          />
        )
      })}
    </div>
  )
}

// ─── Individual slot input ────────────────────────────────────────────────────

function SlotInput({ tone, label, value, onChange }) {
  const ref = useRef(null)
  const [focused, setFocused] = useState(false)
  const isFilled = value.trim().length > 0

  // Keep DOM in sync when value changes externally (e.g. topic switch)
  const prevTopicRef = useRef(label)
  if (prevTopicRef.current !== label) {
    prevTopicRef.current = label
    if (ref.current && !focused) {
      ref.current.textContent = isFilled ? value : label
    }
  }

  function handleFocus() {
    setFocused(true)
    if (ref.current && !isFilled) {
      ref.current.textContent = ''
    }
    // Move caret to end
    requestAnimationFrame(() => {
      if (!ref.current) return
      const range = document.createRange()
      range.selectNodeContents(ref.current)
      range.collapse(false)
      const sel = window.getSelection()
      sel?.removeAllRanges()
      sel?.addRange(range)
    })
  }

  function handleBlur() {
    setFocused(false)
    const text = ref.current?.textContent?.trim() || ''
    if (!text) {
      if (ref.current) ref.current.textContent = label
      onChange('')
    } else {
      onChange(text)
    }
  }

  function handleInput() {
    const text = ref.current?.textContent?.trim() || ''
    onChange(text)
  }

  const cls = [
    'etm-field-input',
    isFilled ? `etm-field-input--filled etm-field-input--filled-${tone}` : 'etm-field-input--empty',
  ].join(' ')

  return (
    <span
      ref={ref}
      contentEditable
      suppressContentEditableWarning
      spellCheck={false}
      className={cls}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onInput={handleInput}
    >
      {isFilled ? value : label}
    </span>
  )
}

// ─── Related section ──────────────────────────────────────────────────────────

function SectionRelated({ person, kind, seat, year, t }) {
  const isAdun = kind === 'adun'
  const tone = isAdun ? 'violet' : 'leaf'
  const eyebrow = t('representative.related_section.eyebrow')
  const title = isAdun
    ? t('representative.related_section.title_adun')
    : t('representative.related_section.title_mp')
  const titleKw = `${seat.federalSeatCode} ${seat.federalSeatName}`

  return (
    <section className="rep-section rep-section--paper">
      <div className="rep-sec-inner">
        <p className={`rep-eyebrow rep-eyebrow--${tone}`}>{eyebrow}</p>
        <h2 className="rep-sec-title">
          {title} <span style={{ color: `var(--${tone})` }}>{titleKw}.</span>
        </h2>
        <p className="rep-sec-sub">
          {isAdun
            ? t('representative.related_section.sub_adun')
            : t('representative.related_section.sub_mp')}
        </p>
      </div>
      <div className="related-track">
        {isAdun ? (
            <>
              {/* MP card */}
              {seat.mp && (
                <Link
                  to={`/representative/${year}/${seat.federalSeatCode}`}
                  className="related-rep-card related-rep-card--leaf"
                >
                  <span className="related-rep-card__badge">{seat.federalSeatCode} {t('representative.related_section.mp_badge_suffix')}</span>
                  <span className="related-rep-card__name">{seat.mp.name}</span>
                  <span className="related-rep-card__seat">{seat.federalSeatName}</span>
                  <span className="related-rep-card__party">{t('representative.related_section.party_year')(seat.mp.party, seat.mp.electedYear)}</span>
                  <span className="related-rep-card__link">{t('representative.related_section.view_mp')}</span>
                </Link>
              )}
              {/* Sibling ADUNs */}
              {(seat.aduns || [])
                .filter((a) => a.stateSeatCode !== person.stateSeatCode)
                .map((adun) => (
                  <Link
                    key={adun.stateSeatCode}
                    to={`/representative/${year}/${seat.federalSeatCode}/${adun.stateSeatCode}`}
                    className="related-rep-card related-rep-card--violet"
                  >
                    <span className="related-rep-card__badge">{adun.stateSeatCode} {t('representative.related_section.adun_badge_suffix')}</span>
                    <span className="related-rep-card__name">{adun.name}</span>
                    <span className="related-rep-card__seat">{adun.stateSeatName}</span>
                    <span className="related-rep-card__party">{t('representative.related_section.party_year')(adun.party, adun.electedYear)}</span>
                    <span className="related-rep-card__link">{t('representative.related_section.view_profile')}</span>
                  </Link>
                ))}
            </>
          ) : (
            /* MP view: show ADUNs */
            (seat.aduns || []).map((adun) => (
              <Link
                key={adun.stateSeatCode}
                to={`/representative/${year}/${seat.federalSeatCode}/${adun.stateSeatCode}`}
                className="related-rep-card related-rep-card--leaf"
              >
                <span className="related-rep-card__badge">{adun.stateSeatCode} {t('representative.related_section.adun_badge_suffix')}</span>
                <span className="related-rep-card__name">{adun.name}</span>
                <span className="related-rep-card__seat">{adun.stateSeatName}</span>
                <span className="related-rep-card__party">{t('representative.related_section.party_year')(adun.party, adun.electedYear)}</span>
                <span className="related-rep-card__link">{t('representative.related_section.view_profile')}</span>
              </Link>
            ))
          )}
      </div>
    </section>
  )
}
