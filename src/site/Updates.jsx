// What changed in the data: a few on the homepage, and all of them at /updates/.
import { useLanguage } from './language.jsx'

/** The homepage section. */
export function LatestChanges({ date, details, changes }) {
  const { text, href } = useLanguage()
  const words = text.updates
  return (
    <section className="band paper" id="updates">
      <div className="wrap latest">
        <div>
          <h2>{words.title}</h2>
          <p className="band-lead">{words.lead}</p>
          {details > 0 && (
            <p className="band-lead">
              <b className="big-number">{words.number(details)}</b> {words.added(date)}
            </p>
          )}
          <a className="button second" href={href('/updates/')}>{words.all}</a>
        </div>
        <Changes changes={changes} />
      </div>
    </section>
  )
}

/** The page at /updates/. */
export function EveryChange({ changes }) {
  const { text, href } = useLanguage()
  const words = text.updates
  return (
    <div className="view wrap every-change">
      <p className="back"><a href={href('/#updates')}>{words.back}</a></p>
      <h1>{words.every}</h1>
      <p className="band-lead">{words.dates}</p>
      <div className="panel"><Changes changes={changes} /></div>
    </div>
  )
}

function Changes({ changes }) {
  const { text, href } = useLanguage()
  const words = text.updates
  const subject = ({ type, now, seat, state }) =>
    type === 'contact' ? text.stateName(state) : type === 'vacant' ? seat : now
  return (
    <ul className="changes">
      {changes.map((change) => (
        <li key={`${change.type} ${change.path} ${change.date}`}>
          <time dateTime={change.date}>{words.date(change.date)}</time>
          <div>
            <b><a href={href(change.path)}>{subject(change)}</a>{words[change.type](change)}</b>
            <p>{words[`${change.type}Note`](change)}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
