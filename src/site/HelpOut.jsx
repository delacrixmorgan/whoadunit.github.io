// Helping to fill in missing contact details: first pick a state, then the kind of
// detail you know, then the seat it belongs to.
import { useState } from 'react'
import { useLanguage } from './language.jsx'
import { usePopups } from './Popups.jsx'

/** The page at /help/. The homepage has the same list in its own section. */
export function HelpOut({ gaps, total }) {
  const words = useLanguage().text.help
  return (
    <section className="band ink help-out">
      <div className="wrap">
        <h1>{words.title}</h1>
        <Gaps gaps={gaps} total={total} />
      </div>
    </section>
  )
}

/** Every state, with how much is missing and a bar for how much we have. */
export function Gaps({ gaps, total }) {
  const { text, href } = useLanguage()
  const words = text.help
  return (
    <>
      <p className="band-lead">{words.lead(total)}</p>
      <ul className="gaps">
        {gaps.map(({ name, path, missing, wanted }) => (
          <li key={name}>
            <a href={href(path)}>
              <b>{text.stateName(name)}</b> <span>{words.missing(missing)}</span>
              <Bar have={wanted - missing} of={wanted} />
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}

const Bar = ({ have, of }) => (
  <span className="bar" aria-hidden="true"><span style={{ width: `${(have / of) * 100}%` }} /></span>
)

/** One state's page, such as /help/sabah/. */
export function StateHelp({ state, held, missing, seats }) {
  const { text, href } = useLanguage()
  const words = text.help
  const kinds = Object.keys(words.one)
  const needing = (kind) => seats.filter((seat) => seat.missing.includes(kind))
  // Starts with the kind missing most
  const [kind, setKind] = useState(() => kinds.reduce((a, b) => (needing(b).length > needing(a).length ? b : a)))
  const [picked, setPicked] = useState(false)
  const needed = needing(kind)
  const title = needed.length ? words.whose(kind) : words.complete(kind, state)

  return (
    <div className="view wrap state-help">
      <p className="back"><a href={href('/help/')}>{words.allStates}</a></p>
      <div className="state-help-top">
        <div>
          <h1>{text.stateName(state)}<span className="sr">{words.state}</span></h1>
          <p>{words.how}</p>
        </div>
        <p className="state-help-total"><b>{missing}</b> <span>{words.total(missing)}</span></p>
      </div>

      <div className="counters" role="group" aria-label={words.kind}>
        {kinds.map((each) => {
          const n = needing(each).length
          return (
            <button
              key={each}
              aria-pressed={each === kind}
              onClick={() => {
                setKind(each)
                setPicked(true)
              }}
            >
              <b>{n}</b> <strong>{(n === 1 ? words.one : words.many)[each]}<span className="sr">{words.isMissing}</span></strong>{' '}
              <small>{words.have(held - n, held)}</small>
              <Bar have={held - n} of={held} />
            </button>
          )
        })}
      </div>

      <section className="needed" aria-labelledby="needed">
        <h2 id="needed">{title}</h2>
        {needed.length
          ? ['mp', 'adun'].map((level) => <Needed key={level} level={level} kind={kind} seats={needed.filter((seat) => seat.level === level)} />)
          : <p>{missing ? words.another : words.allComplete}</p>}
      </section>
      <p className="sr" role="status">{picked && title}</p>
    </div>
  )
}

function Needed({ level, kind, seats }) {
  const words = useLanguage().text.help
  const { suggest } = usePopups()
  if (!seats.length) return null
  return (
    <section className={`needed-group ${level}`}>
      <h3>{words.seats[level](seats.length)}</h3>
      <ul>
        {seats.map((seat) => (
          <li key={seat.code}>
            <button onClick={() => suggest(seat, kind)}>
              <b>{seat.seat}</b> <span>{seat.name}</span>
              <span className="sr">{words.add(kind)}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
