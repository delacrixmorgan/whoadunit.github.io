// One seat's own page: its ticket, how to get in touch, who else represents the
// area, and where our details came from.
import { useLanguage } from './language.jsx'
import { usePopups } from './Popups.jsx'
import { statePath, telLink } from './seat.js'
import Ticket from './Ticket.jsx'

export default function Profile({ seat, related }) {
  const { text, href } = useLanguage()
  const words = text.profile
  const { share, suggest } = usePopups()
  return (
    <div className="view wrap">
      <p className="back">
        <a href={href('/')}>{words.home}</a>
        <a href={href(statePath(seat.state))}>{words.state(seat.state)}</a>
      </p>
      <Ticket seat={seat} heading="h1" />

      <div className="profile">
        <section className="panel">
          <h2>{seat.name ? words.contact : words.vacant}</h2>
          {seat.name ? <Contacts seat={seat} /> : <p>{words.vacantAdvice(seat, related)}</p>}
          <div className="button-row">
            <button className="button" onClick={() => suggest(seat, seat.name ? 'phone' : 'name')}>{words.suggest}</button>
            <button className="button second" onClick={() => share(seat)}>{words.share}</button>
          </div>
        </section>

        <div className="profile-side">
          <Related seat={seat} related={related} />
          <Record seat={seat} related={related} />
        </div>
      </div>
    </div>
  )
}

function Contacts({ seat }) {
  const words = useLanguage().text.profile
  const { copy, suggest } = usePopups()
  const details = [
    ...seat.phone.map((value) => ({ kind: 'phone', value, link: telLink(value) })),
    ...seat.email.map((value) => ({ kind: 'email', value, link: `mailto:${value}` })),
    // A few seats have two offices, separated by a semicolon
    ...(seat.address?.split('; ') ?? []).map((value) => ({ kind: 'address', value })),
  ]
  const missing = Object.keys(words.missing).filter((kind) => !details.some((detail) => detail.kind === kind))
  const social = ['facebook', 'instagram', 'x', 'website'].flatMap((site) =>
    seat[site].map((url, i) => ({ url, label: i ? words.another[site] : words.sites[site] })),
  )

  return (
    <>
      <ul className="contacts">
        {details.map(({ kind, value, link }) => (
          <li key={value}>
            <div>
              <span className="contact-kind">{words.kinds[kind]}</span>
              {link ? <a href={link}>{value}</a> : <b>{value}</b>}
            </div>
            <button className="button small second" onClick={() => copy(value, words.copied)}>
              {words.copy}<span className="sr"> {value}</span>
            </button>
          </li>
        ))}
        {missing.map((kind) => (
          <li key={kind}>
            <p>{words.missing[kind]}</p>
            <button className="button small add" onClick={() => suggest(seat, kind)}>
              {words.add}<span className="sr">: {words.kinds[kind]}</span>
            </button>
          </li>
        ))}
      </ul>
      {social.length > 0 && (
        <p className="quiet">
          {words.alsoOn}{' '}
          {social.map(({ url, label }, i) => (
            <span key={url}>
              {i > 0 && ', '}
              <a href={url} target="_blank" rel="noopener">{label}</a>
            </span>
          ))}
        </p>
      )}
    </>
  )
}

/** An MP's page lists the ADUNs in the area. An ADUN's page shows the MP. */
function Related({ seat, related }) {
  const { text, href } = useLanguage()
  const words = text.profile
  return (
    <section className="panel">
      <h2>{seat.level === 'adun' ? words.mp : related.length ? words.aduns : words.noAdun}</h2>
      {related.length ? (
        <ul className="related">
          {related.map(({ path, name, seat }) => (
            <li key={path}>
              <a href={href(path)}>
                <b>{name ?? words.vacantName}</b> <span>{seat}</span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="quiet">{words.noAdunReason}</p>
      )}
    </section>
  )
}

function Record({ seat, related }) {
  const { text, href } = useLanguage()
  const words = text.profile
  // Neighbourhoods are recorded for ADUN seats, so an MP's page lists them by ADUN seat
  const parts = seat.level === 'mp' ? related.filter((part) => part.areas.length) : []
  return (
    <section className="panel record">
      <h2>{words.record}</h2>
      <p>{words.holder(seat)}</p>
      <p className="quiet">
        {seat.electedOn && `${words.elected(seat.electedOn)} `}
        {seat.lastChecked ? words.checked(seat.lastChecked) : words.unchecked}
      </p>
      {seat.sources.length > 0 && (
        <>
          <h3>{words.sources}</h3>
          <ul className="quiet">
            {seat.sources.map((source) => (
              <li key={source.details.join()}>{words.details(source.details)}: <Source {...source} /></li>
            ))}
          </ul>
        </>
      )}
      {seat.areas.length > 0 && (
        <>
          <h3>{words.areas}</h3>
          <p className="quiet">{listAreas(seat.areas)}</p>
        </>
      )}
      {parts.length > 0 && (
        <>
          <h3>{words.areas}</h3>
          <ul className="quiet parts-covered">
            {parts.map((part) => (
              <li key={part.path}><a href={href(part.path)}>{part.seat}</a>: {listAreas(part.areas)}</li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}

const listAreas = (areas) => [...new Set(areas)].join(', ')

// Some sources are copies kept by the Internet Archive. Those show the original
// site's name, as that's who published the details.
const ARCHIVE = /^https:\/\/web\.archive\.org\/web\/\d+\//

function Source({ url, note, same }) {
  const { text, href } = useLanguage()
  const words = text.profile
  if (same) return <a href={href(same.path)}>{words.sameAs(same)}</a>
  const site = new URL(url.replace(ARCHIVE, '')).hostname.replace(/^www\./, '')
  const notes = [ARCHIVE.test(url) && words.archived, note && words.note(note)].filter(Boolean)
  return (
    <>
      <a href={url} target="_blank" rel="noopener">{site}</a>
      {notes.length > 0 && ` (${notes.join('; ')})`}
    </>
  )
}
