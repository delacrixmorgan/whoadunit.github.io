import { useLanguage } from './language.jsx'

// Each row is 12 columns wide. A fixed layout, not a map.
const ROOMS = [
  ['Perlis', 2], ['Kedah', 3], ['Kelantan', 3], ['Terengganu', 4],
  ['Penang', 3], ['Perak', 4], ['Pahang', 5],
  ['Selangor', 4], ['Kuala Lumpur', 3], ['Negeri Sembilan', 5],
  ['Putrajaya', 3], ['Malacca', 3], ['Johor', 6],
  ['Sarawak', 5], ['Labuan', 3], ['Sabah', 4],
]

/**
 * Every state with its number of MPs and ADUNs. `mine` is the visitor's own state
 * and `open` the one being shown. Without onPick(event, state), each is a plain link.
 */
export default function FloorPlan({ states, mine, open, onPick }) {
  const { text, href } = useLanguage()
  const words = text.plan
  return (
    <>
      <nav className="plan" aria-label={words.label}>
        {ROOMS.map(([name, columns]) => {
          const state = states.find((state) => state.name === name)
          const { path, mps, aduns } = state
          return (
            <a
              key={name}
              className={`room ${name === mine ? 'mine' : ''}`}
              style={{ gridColumn: `span ${columns}` }}
              href={href(path)}
              aria-current={name === open ? 'true' : undefined}
              onClick={onPick && ((event) => onPick(event, state))}
            >
              <b>{text.stateName(name)}</b>
              {name === mine && <span className="sr">{words.mine}</span>}
              <span className="room-counts">
                <span className="mp">{mps}<span className="sr">{words.mps(mps)}</span></span>
                {aduns > 0 && <span className="adun">{aduns}<span className="sr">{words.aduns}</span></span>}
              </span>
            </a>
          )
        })}
      </nav>
      <p className="plan-key" aria-hidden="true">
        <span className="mp">{words.keyMps}</span>
        <span className="adun">{words.keyAduns}</span>
      </p>
    </>
  )
}
