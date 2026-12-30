// All states: the floor plan, with one state open beside it. Every state has its
// own address. Picking one swaps the open state and leaves the plan where it is.
// /states/ has no state in its address, so it shows the whole country's totals there.
import { useEffect, useRef, useState } from 'react'
import { withSiteName } from './config.js'
import FloorPlan from './FloorPlan.jsx'
import { useLanguage } from './language.jsx'
import { HIDE_WHILE_RETURNING, doneReturning, readSaved } from './saved.js'
import { seatPath } from './seat.js'
import { loadSeats } from './seats.js'

// Loads the seats early, so the state is ready by the time it's picked.
// If this fails, picking a state tries again.
const getReady = () => loadSeats().catch(() => {})

export default function States({ page }) {
  const { text, href, path, setPath } = useLanguage()
  const words = text.states
  const [open, setOpen] = useState(page.open) // Null shows the overview
  const [mine, setMine] = useState(null) // The visitor's saved state
  const [show, setShow] = useState('both')
  const panel = useRef()
  const chooses = page.path === '/states/' // No state in the address, so the visitor's own can open
  const inAddress = page.states.find((state) => state.path === path)

  useEffect(() => {
    const code = readSaved()
    if (!code) return
    loadSeats()
      .then((seats) => {
        const state = seats.area(code)?.mp.state
        if (!state) return
        setMine(state)
        // Unless they have already picked another
        if (chooses && location.pathname === href(page.path)) setOpen(seats.state(state))
      }, () => {}) // The page still works without it
      .finally(doneReturning)
  }, [])

  // The browser's back and forward buttons
  useEffect(() => {
    const follow = async () => {
      const state = page.states.find(({ path }) => href(path) === location.pathname)
      const name = state?.name ?? mine
      document.title = withSiteName(state?.title ?? page.title)
      setPath(state?.path ?? page.path)
      if (name === (open?.name ?? null)) return // "Skip the menu" also counts as moving in history
      if (!name) return setOpen(null)
      try {
        setOpen((await loadSeats()).state(name))
      } catch {
        location.reload()
      }
    }
    addEventListener('popstate', follow)
    return () => removeEventListener('popstate', follow)
  }, [mine, open])

  const pick = async (event, { name, path, title }) => {
    // Opening in a new tab or window works as it does for any link
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    try {
      const seats = await loadSeats()
      if (location.pathname !== href(path)) history.pushState(null, '', href(path))
      document.title = withSiteName(title)
      setPath(path)
      setOpen(seats.state(name))
      // After the new state is drawn. On phones it is below the plan.
      requestAnimationFrame(() => {
        const { top } = panel.current.getBoundingClientRect()
        if (top < 0 || top > innerHeight / 2) panel.current.scrollIntoView()
      })
    } catch {
      location.assign(href(path))
    }
  }

  return (
    <div className="view wrap states">
      {chooses && <script dangerouslySetInnerHTML={{ __html: HIDE_WHILE_RETURNING }} />}
      <h1>{inAddress ? words.stateTitle({ ...inAddress, state: inAddress.name }) : words.title}</h1>
      <a className="skip button" href="#open-state">{open ? words.skip(open.name) : words.skipOverview}</a>
      <div className="states-columns">
        <div className="states-plan" onPointerEnter={getReady} onFocus={getReady}>
          <FloorPlan states={page.states} mine={mine} open={open?.name} onPick={pick} />
        </div>
        <section className="open-state" ref={panel} aria-labelledby="open-state">
          {open ? <OpenState {...open} show={show} onShow={setShow} /> : <Overview {...page.overview} />}
        </section>
      </div>
      <p className="sr" role="status">{!open || open === page.open ? '' : words.showing(open.name)}</p>
    </div>
  )
}

/** The totals, and the seats nobody holds. */
function Overview({ mps, aduns, vacant }) {
  const { text } = useLanguage()
  const words = text.states
  return (
    <div className="overview">
      <h2 id="open-state">{words.overview}</h2>
      <p>{words.overviewLead({ mps, aduns })}</p>
      {vacant.length > 0 && (
        <>
          <h3>{words.empty}</h3>
          <ul className="one-kind">
            {vacant.map((seat) => (
              <li key={seat.code}><Seat seat={seat} level={seat.level} note={words.emptySeat(seat)} /></li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

function OpenState({ name, areas, show, onShow }) {
  const { text } = useLanguage()
  const words = text.states
  const mps = areas.map((area) => area.mp)
  const aduns = areas.flatMap((area) => area.aduns)
  const filters = { both: words.both, mp: words.mps(mps.length), adun: words.aduns(aduns.length) }
  const byArea = aduns.length > 0 && show === 'both'
  const level = aduns.length > 0 && show === 'adun' ? 'adun' : 'mp'

  return (
    <>
      <div className="open-state-top">
        <h2 id="open-state">{text.stateName(name)}</h2>
        {aduns.length > 0 ? (
          <div className="filters" role="group" aria-label={words.filter}>
            {Object.entries(filters).map(([value, label]) => (
              <button key={value} className={value} aria-pressed={value === show} onClick={() => onShow(value)}>
                {label}
              </button>
            ))}
          </div>
        ) : (
          <p>{words.noAduns}</p>
        )}
      </div>
      {byArea ? (
        <ul>
          {areas.map(({ mp, aduns }) => (
            <li className="area" key={mp.code}>
              <Seat seat={mp} level="mp" />
              <ul>
                {aduns.map((seat) => <li key={seat.code}><Seat seat={seat} level="adun" /></li>)}
              </ul>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="one-kind">
          {(level === 'adun' ? aduns : mps).map((seat) => (
            <li key={seat.code}><Seat seat={seat} level={level} /></li>
          ))}
        </ul>
      )}
    </>
  )
}

/** The seat leads, and whoever holds it now comes second. A `note` is shown in their place. */
function Seat({ seat, level, note }) {
  const { text, href } = useLanguage()
  return (
    <a className={`seat ${level}`} href={href(seatPath(seat))}>
      <b>{seat.seat}</b>
      {note ? (
        <span className="seat-holder">{note}</span>
      ) : (
        <>
          <span className="sr">, {text.role[level]}: </span>
          <span className={seat.name ? 'seat-holder' : 'seat-holder vacant'}>{seat.name ?? text.states.vacant}</span>
        </>
      )}
    </a>
  )
}
