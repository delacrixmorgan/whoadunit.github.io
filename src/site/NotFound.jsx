// Shown for any address that isn't a page. Old-site addresses never get this far:
// oldLinks.js sends them on first.
import { useState } from 'react'
import { useLanguage } from './language.jsx'
import { usePopups } from './Popups.jsx'
import { seatPath } from './seat.js'
import { loadSeats } from './seats.js'
import Tile from './Tile.jsx'

// What the display counts through before it settles on the last one. 404 is skipped.
const COUNT = ['401', '402', '403', '405']

export default function NotFound() {
  const { text, href } = useLanguage()
  const words = text.notFound
  const { say } = usePopups()
  const [seat, setSeat] = useState(null) // The seat being called, once they take a number
  const [waiting, setWaiting] = useState(false)

  const takeNumber = async () => {
    if (waiting) return
    setWaiting(true)
    try {
      const seats = await loadSeats()
      setSeat(seats.randomSeat(seat?.code))
    } catch {
      say(words.failed)
    }
    setWaiting(false)
  }

  return (
    <section className="hero not-found">
      <div className="wrap">
        <div>
          <h1>{words.title}</h1>
          <p className="lead">{words.lead}</p>
          <div className="button-row">
            <a className="button" href={href('/')}>{words.home}</a>
            <a className="button second" href={href('/states/')}>{words.states}</a>
          </div>
        </div>

        <div>
          <div className="machine">
            <div className="machine-top">
              <p>{words.serving}</p>
              <button className="button" onClick={takeNumber}>{words.take}</button>
            </div>
            <p className="machine-number">{seat ? seat.code : <Count />}</p>
            <div className="machine-slot" />
          </div>
          {/* The key prints a new slip each time */}
          {seat ? <SeatSlip key={seat.code} seat={seat} /> : <LostSlip />}
        </div>
        <p className="sr" role="status">{seat && words.called(seat)}</p>
      </div>
    </section>
  )
}

function Count() {
  return (
    <>
      <span className="sr">{COUNT.at(-1)}</span>
      <span className="machine-count" aria-hidden="true">
        {COUNT.map((number) => <span key={number}>{number}</span>)}
      </span>
    </>
  )
}

/** The slip for the page they asked for. */
function LostSlip() {
  const words = useLanguage().text.notFound
  return (
    <article className="ticket empty slip">
      <div className="slip-mark" aria-hidden="true">?</div>
      <div className="ticket-text">
        <p className="ticket-role">{words.yours}</p>
        <h2>{words.nobody}</h2>
        <p className="ticket-seat">{words.ahead}</p>
      </div>
      <div className="ticket-stub"><b>404</b></div>
    </article>
  )
}

function SeatSlip({ seat }) {
  const { text, href } = useLanguage()
  const words = text.notFound
  return (
    <article className={`ticket ${seat.level} slip`}>
      <div className="ticket-art"><Tile seat={seat} /></div>
      <div className="ticket-text">
        <p className="ticket-role">{words.seat[seat.level]}</p>
        <h2>{seat.seat}</h2>
        <p className="ticket-seat">{text.stateName(seat.state)}</p>
      </div>
      <div className="ticket-stub">
        <a className="button small" href={href(seatPath(seat))}>
          {words.see}<span className="sr">: {seat.seat}</span>
        </a>
      </div>
    </article>
  )
}
