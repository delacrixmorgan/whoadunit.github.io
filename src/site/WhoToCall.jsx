// Pick a problem, and see who to contact first and who to go to next. The
// representative is whoever is on the tickets above.
import { useState } from 'react'
import { useLanguage } from './language.jsx'
import { seatPath } from './seat.js'

// Who takes up each problem. The advice itself is in text/.
const TAKEN_UP_BY = {
  drain: 'adun', road: 'adun', rubbish: 'adun', light: 'adun', water: 'adun', land: 'adun', flood: 'adun',
  school: 'mp', clinic: 'mp', prices: 'mp', internet: 'mp', mykad: 'mp',
}

export default function WhoToCall({ area }) {
  const { text, href } = useLanguage()
  const words = text.who
  const [problem, setProblem] = useState('drain')
  const [picked, setPicked] = useState(false)
  const steps = stepsFor(problem, area, words)

  return (
    <section className="band gold" id="who">
      <div className="wrap">
        <h2>{words.title}</h2>
        <p className="band-lead">{words.lead}</p>
        <div className="who">
          <div className="problems" role="group" aria-label={words.problem}>
            {Object.entries(words.problems).map(([id, { label }]) => (
              <button
                key={id}
                aria-pressed={id === problem}
                onClick={() => {
                  setProblem(id)
                  setPicked(true)
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="who-answer">
            <ol className="steps">
              {steps.map(({ level, name, link, title, note }, i) => (
                <li key={i} className={level}>
                  <span className="step-number" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{link ? <><a href={href(link)}>{name}</a>, {title}</> : title}</h3>
                    <p>{note}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="who-area">
              {words.showing(area.adun ?? area.mp)} <a href="#search">{words.change}</a>
            </p>
          </div>
        </div>
        <p className="sr" role="status">
          {picked && words.order(steps.map(({ name, title }) => [name, title].filter(Boolean).join(', ')))}
        </p>
      </div>
    </section>
  )
}

function stepsFor(problem, { mp, adun }, words) {
  const inTerritory = !mp.hasAdun
  const about = words.problems[problem]
  // Some advice depends on the state
  const inState = (advice) => (typeof advice === 'function' ? advice(mp.state) : advice)
  const level = inTerritory ? 'mp' : TAKEN_UP_BY[problem]
  const seat = level === 'mp' ? mp : adun

  const representative = () => {
    if (!seat) return { title: words.unknown, note: words.choose(mp) }
    if (!seat.name) return { title: words.vacant(level), note: words.vacantAdvice(someoneElse(level, { mp, adun, inTerritory })) }
    const passedOn = inTerritory && TAKEN_UP_BY[problem] === 'adun'
    return {
      name: seat.name,
      link: seatPath(seat),
      title: words.yours(level),
      note: [passedOn && words.noAdun, about.next ?? (passedOn ? null : words.next)].filter(Boolean).join(' '),
    }
  }
  return [{ title: inState(about.first), note: inState(about.why) }, { level, ...representative() }]
}

// While a seat is empty: the level of the area's other representative, if there is one
function someoneElse(level, { mp, adun, inTerritory }) {
  if (level === 'adun') return mp.name ? 'mp' : null
  // Before they choose their part of the area, we don't know if their ADUN seat is empty
  return inTerritory || (adun && !adun.name) ? null : 'adun'
}
