import { useLanguage } from './language.jsx'
import { usePopups } from './Popups.jsx'
import { seatPath, telLink } from './seat.js'
import Tile from './Tile.jsx'

/**
 * The ticket for one seat. On the seat's own page, pass `heading="h1"`: the
 * name becomes the page heading and stops being a link to itself.
 */
export default function Ticket({ seat, heading: Heading = 'h2' }) {
  const { text, href } = useLanguage()
  const words = text.ticket
  const { share, suggest } = usePopups()
  const [phone] = seat.phone
  const [email] = seat.email
  const name = seat.name ?? words.empty
  // Read out after each button's label, so "Call" says who it calls
  const whose = <span className="sr">{` ${seat.name ?? seat.seat}`}</span>

  return (
    <article className={`ticket ${seat.level} ${seat.name ? '' : 'empty'}`}>
      <div className="ticket-art"><Tile seat={seat} /></div>
      <div className="ticket-text">
        <p className="ticket-role">{words.role[seat.level]}</p>
        <Heading>{Heading === 'h1' ? name : <a href={href(seatPath(seat))}>{name}</a>}</Heading>
        <p className="ticket-seat">
          {seat.seat}, {text.stateName(seat.state)}
          {seat.party && <><br />{text.party(seat.party)}</>}
        </p>
      </div>
      <div className="ticket-stub">
        {phone && <a className="button small" href={telLink(phone)}>{words.call}{whose}</a>}
        {email && <a className={`button small ${phone ? 'second' : ''}`} href={`mailto:${email}`}>{words.email}{whose}</a>}
        {seat.name && !phone && !email && (
          <button className="button small second" onClick={() => suggest(seat)}>{words.addContact}{whose}</button>
        )}
        <button className="button small second" onClick={() => share(seat)}>{words.share}{whose}</button>
      </div>
    </article>
  )
}
