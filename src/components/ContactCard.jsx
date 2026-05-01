import { Link } from 'react-router-dom'
import CopyButton from './CopyButton.jsx'
import { useT } from '../i18n/LanguageContext.jsx'

const ROW_DEFS = [
  { key: 'email',       labelKey: 'email',          mode: 'copy' },
  { key: 'phoneNumber', labelKey: 'phone',          mode: 'copy' },
  { key: 'address',     labelKey: 'service_centre', mode: 'copy' },
  { key: 'facebook',    labelKey: 'facebook',       mode: 'link', platform: 'facebook' },
  { key: 'twitter',     labelKey: 'twitter',        mode: 'link', platform: 'twitter' },
  { key: 'instagram',   labelKey: 'instagram',      mode: 'link', platform: 'instagram' },
  { key: 'website',     labelKey: 'website',        mode: 'link', platform: 'website' },
]

function toList(v) {
  if (v == null) return []
  const arr = Array.isArray(v) ? v : [v]
  const out = []
  for (const x of arr) {
    if (x == null) continue
    const s = String(x).trim()
    if (!s) continue
    if (s.startsWith('[') && s.endsWith(']')) {
      try {
        const parsed = JSON.parse(s)
        if (Array.isArray(parsed)) {
          for (const p of parsed) {
            const ps = String(p ?? '').trim()
            if (ps) out.push(ps)
          }
          continue
        }
      } catch { /* fall through */ }
    }
    out.push(s)
  }
  return out
}

function buildSocialUrl(platform, raw) {
  const v = String(raw || '').trim()
  if (/^https?:\/\//i.test(v)) return v
  const cleaned = v.replace(/^@+/, '').replace(/^\/+/, '')
  switch (platform) {
    case 'facebook':  return `https://facebook.com/${cleaned}`
    case 'twitter':   return `https://x.com/${cleaned}`
    case 'instagram': return `https://instagram.com/${cleaned}`
    case 'website':   return `https://${cleaned}`
    default:          return v
  }
}

function displayLabel(platform, raw) {
  const v = String(raw || '').trim()
  if (platform === 'website') {
    try {
      const u = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`)
      const path = u.pathname && u.pathname !== '/' ? u.pathname.replace(/\/+$/, '') : ''
      return u.hostname.replace(/^www\./i, '') + path
    } catch {
      return v
    }
  }
  if (/^https?:\/\//i.test(v)) {
    try {
      const u = new URL(v)
      const seg = u.pathname.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean).pop()
      return seg ? `@${seg}` : u.hostname.replace(/^www\./i, '')
    } catch {
      return v
    }
  }
  return v.startsWith('@') ? v : `@${v.replace(/^\/+/, '')}`
}

export default function ContactCard({ person, kind = 'mp', asLink = true }) {
  const t = useT()
  if (!person) return null
  const tone = kind === 'mp' ? 'leaf' : 'violet'
  const roleLabel = kind === 'mp'
    ? t('representative.contact_card_role_mp')
    : t('representative.contact_card_role_adun')
  const profilePath = kind === 'mp'
    ? `/representative/2022/${person.federalSeatCode}`
    : `/representative/2022/${person.federalSeatCode}/${person.stateSeatCode}`

  const subLabel = `${person.party}${
    kind === 'mp'
      ? ` · ${person.federalSeatCode} ${person.federalSeatName}`
      : ` · ${person.stateSeatCode} ${person.stateSeatName}`
  }`

  const headerInner = (
    <>
      <div className="contact-card__role">{roleLabel}</div>
      <div className="contact-card__name">
        {person.name}
        {asLink && <span className="contact-card__header-arrow" aria-hidden="true">→</span>}
      </div>
      <div style={{ marginTop: '0.25rem', fontSize: '0.8125rem', opacity: 0.85 }}>
        {subLabel}
      </div>
    </>
  )

  return (
    <article className="contact-card">
      {asLink ? (
        <Link
          to={profilePath}
          className={`contact-card__header contact-card__header--${tone} contact-card__header--link`}
        >
          {headerInner}
        </Link>
      ) : (
        <div className={`contact-card__header contact-card__header--${tone}`}>
          {headerInner}
        </div>
      )}

      <div className="contact-card__body">
        {ROW_DEFS.map((def) => {
          const values = toList(person[def.key])
          return (
            <div className="contact-row" key={def.key}>
              <div className="contact-row__main">
                <div className="contact-row__label">{t(`representative.contact_card_labels.${def.labelKey}`)}</div>
                {values.length === 0 ? (
                  <div className="contact-row__missing">{t('common.not_available')}</div>
                ) : (
                  <div className="contact-row__items">
                    {values.map((value, i) =>
                      def.mode === 'copy' ? (
                        <div className="contact-row__item" key={i}>
                          <div className="contact-row__value">{value}</div>
                          <CopyButton value={value} />
                        </div>
                      ) : (
                        <a
                          key={i}
                          className={`contact-row__link contact-row__link--${tone}`}
                          href={buildSocialUrl(def.platform, value)}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {displayLabel(def.platform, value)}
                        </a>
                      )
                    )}
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </article>
  )
}
