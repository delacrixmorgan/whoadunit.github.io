import { useEffect, useRef, useState } from 'react'
import FloorPlan from './FloorPlan.jsx'
import { Gaps } from './HelpOut.jsx'
import { useLanguage } from './language.jsx'
import { usePopups } from './Popups.jsx'
import { HIDE_EXAMPLE, HIDE_WHILE_RETURNING, doneReturning, readSaved, takeHandedOver, writeSaved } from './saved.js'
import Search from './Search.jsx'
import { loadSeats } from './seats.js'
import Ticket from './Ticket.jsx'
import { LatestChanges } from './Updates.jsx'
import WhoToCall from './WhoToCall.jsx'

const codeOf = ({ mp, adun }) => (adun ?? mp).code

export default function Home({ page }) {
  const { lang, text, shown } = useLanguage()
  const words = text.home
  const { say } = usePopups()
  const [example, setExample] = useState(page.example) // Shown until they choose someone
  const [area, setArea] = useState(example)
  const [saved, setSaved] = useState(null) // The visitor's own area
  const [returning, setReturning] = useState(false)
  const [ready, setReady] = useState(false)
  const [handedOver, setHandedOver] = useState(false)
  const [typed, setTyped] = useState('')
  const tickets = useRef()
  const latest = useRef(0)

  useEffect(() => {
    const before = takeHandedOver(lang)
    if (before) {
      setExample(before.area)
      setArea(before.area)
      setSaved(before.saved)
      setReturning(before.returning)
      setReady(true)
      setHandedOver(true)
      return
    }
    const code = readSaved()
    const request = ++latest.current
    loadSeats()
      .then((seats) => {
        setReady(true)
        const mine = code && seats.area(code)
        if (mine) {
          setSaved(mine)
          setReturning(true)
        } else if (code) writeSaved(null)
        // They have already looked for someone else
        if (request !== latest.current) return
        if (mine) return setArea(mine)
        const random = seats.randomArea()
        setExample(random)
        setArea(random)
      }, () => code && say(words.savedFailed)) // Without one, the built-in example stays
      .finally(doneReturning)
  }, [])

  // Once the same people are drawn, show them as they were: already printed
  useEffect(() => {
    if (!handedOver) return
    doneReturning()
    for (const animation of tickets.current.getAnimations({ subtree: true })) animation.finish()
  }, [handedOver])

  // For the link to the other language. Nothing until we know whose seats to show.
  useEffect(() => {
    shown.current = ready ? { area, saved, returning } : null
  })

  const show = async (code) => {
    const request = ++latest.current
    try {
      const seats = await loadSeats()
      if (request !== latest.current) return // They have since chosen something else
      setArea(seats.area(code))
      // After the new tickets are drawn. On phones they are below the search box.
      requestAnimationFrame(() => tickets.current.scrollIntoView({ block: 'nearest' }))
    } catch {
      say(text.search.failed)
    }
  }

  const { mp, adun, aduns } = area
  const federalTerritory = !mp.hasAdun
  const isSaved = saved !== null && codeOf(saved) === codeOf(area)

  const remember = () => {
    if (!writeSaved(isSaved ? null : codeOf(area))) return say(words.saveBlocked)
    say(isSaved ? words.forgotten : words.saved)
    setSaved(isSaved ? null : area)
    setReturning(false)
  }

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: `${HIDE_WHILE_RETURNING};${HIDE_EXAMPLE}` }} />
      <section className="hero">
        <div className="wrap">
          <div>
            <h1>{returning ? words.welcomeBack : words.title}</h1>
            <p className="lead">{returning && isSaved ? words.savedLead(area) : words.lead}</p>
            <Search typed={typed} onType={setTyped} onPick={show} describedBy="search-note" />
            <p className="try">
              <span>{words.orTry}</span>
              {page.suggestions.map(({ code, label }) => (
                <button
                  key={code}
                  className="text-button"
                  onClick={() => {
                    setTyped('')
                    show(code)
                  }}
                >
                  {label}
                </button>
              ))}
            </p>
            <p className="search-note" id="search-note">{words.territories}</p>
          </div>

          <section className="tickets" ref={tickets} aria-label={words.tickets} tabIndex="-1">
            <Ticket key={mp.code} seat={mp} />
            {adun && <Ticket key={adun.code} seat={adun} />}
            {federalTerritory && <p className="ticket-note">{words.noAdun(mp)}</p>}
            {!adun && !federalTerritory && (
              <div>
                <p className="ticket-note">{words.whichPart(mp)}</p>
                <ul className="parts">
                  {aduns.map((seat) => (
                    <li key={seat.code}>
                      <button
                        onClick={() => {
                          show(seat.code)
                          // This button is about to go, so keep the keyboard's place
                          tickets.current.focus({ preventScroll: true })
                        }}
                      >
                        {seat.seat}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {(adun || federalTerritory) && (
              <p className="ticket-note">
                <span>{isSaved ? words.isSaved : words.isThisYou}</span>
                <button className="text-button" onClick={remember}>{isSaved ? words.forget : words.remember}</button>
              </p>
            )}
          </section>
          <p className="sr" role="status">{area === example ? '' : words.showing(area)}</p>
        </div>
      </section>

      <WhoToCall area={area} />
      <LatestChanges {...page.updates} />

      <section className="band violet" id="states">
        <div className="wrap">
          <h2>{words.browse(page.seatCount)}</h2>
          <p className="band-lead">{words.browseLead}</p>
          <FloorPlan states={page.states} mine={saved?.mp.state} />
        </div>
      </section>

      <section className="band ink" id="help">
        <div className="wrap">
          <h2>{text.help.title}</h2>
          <Gaps gaps={page.gaps} total={page.missingTotal} />
        </div>
      </section>
    </>
  )
}
