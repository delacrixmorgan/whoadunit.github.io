// Sharing, suggesting a change, copying, and the short messages that confirm them.
// Any piece on the page can open these with usePopups().
import { createContext, useContext, useEffect, useId, useRef, useState } from 'react'
import { REPO_URL } from './config.js'
import { useLanguage } from './language.jsx'
import { seatPath } from './seat.js'
import en from './text/en.js'
import Tile from './Tile.jsx'

const Popups = createContext(null)

/**
 * share(seat)            the phone's own share menu, or our pop-up
 * suggest(seat, kind)    the suggestion form, with "phone", "email", "address", "name" or "other" chosen
 * copy(value, message)   copies, then shows the message
 * say(message)           a short message at the bottom of the screen
 */
export const usePopups = () => useContext(Popups)

export function PopupsProvider({ children }) {
  const { text, fullUrl } = useLanguage()
  const [open, setOpen] = useState(null)
  const [message, setMessage] = useState({ words: '', showing: false })
  const timer = useRef()

  const say = (words) => {
    clearTimeout(timer.current)
    setMessage({ words, showing: true })
    // Longer messages stay up for longer, so there's time to read them
    timer.current = setTimeout(() => setMessage({ words, showing: false }), Math.max(2200, words.length * 75))
  }

  const copy = async (value, done) => {
    try {
      await navigator.clipboard.writeText(value)
      say(done)
    } catch {
      say(text.copyBlocked)
    }
  }

  const share = async (seat) => {
    // Computers can have a share menu too, but there a link to copy is more use
    if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
      try {
        return await navigator.share({ text: text.share.message(seat), url: fullUrl(seatPath(seat)) })
      } catch (error) {
        if (error.name === 'AbortError') return // They closed the menu
      }
    }
    setOpen({ Content: SharePopup, seat })
  }

  const suggest = (seat, kind = 'phone') => setOpen({ Content: SuggestPopup, seat, kind })

  // An open pop-up covers the rest of the page, so the message has to sit inside it
  const toast = <Toast {...message} />
  return (
    <Popups.Provider value={{ share, suggest, copy, say }}>
      {children}
      {open
        ? <open.Content {...open} toast={toast} onClose={() => setOpen(null)} />
        : toast}
    </Popups.Provider>
  )
}

function Toast({ words, showing }) {
  return <p className={`toast ${showing ? 'showing' : ''}`} role="status">{words}</p>
}

function Popup({ title, toast, onClose, children }) {
  const { text } = useLanguage()
  const dialog = useRef()
  const titleId = useId()
  useEffect(() => {
    dialog.current.showModal()
    // Browsers start on the first choice, even when another is already chosen
    dialog.current.querySelector(':checked')?.focus()
  }, [])

  const closeFromOutside = (event) => {
    if (event.target !== dialog.current) return
    event.preventDefault() // Lets focus go back to the button that opened it
    dialog.current.close()
  }

  return (
    <dialog ref={dialog} aria-labelledby={titleId} onClose={onClose} onMouseDown={closeFromOutside}>
      <div className="popup">
        <h2 id={titleId}>{title}</h2>
        {children}
        <button className="popup-close" aria-label={text.close} onClick={() => dialog.current.close()}>×</button>
      </div>
      {toast}
    </dialog>
  )
}

function SharePopup({ seat, ...popup }) {
  const { copy } = usePopups()
  const { text, fullUrl } = useLanguage()
  const words = text.share
  const url = fullUrl(seatPath(seat))
  const whatsapp = `https://wa.me/?text=${encodeURIComponent(`${words.message(seat)} ${url}`)}`
  return (
    <Popup title={words.title} {...popup}>
      <div className={`share-card ${seat.level}`}>
        <Tile seat={seat} />
        <div>
          <b>{seat.name ?? words.empty}</b>
          <span>{words.seat(seat)}</span>
        </div>
      </div>
      <p className="share-link">{url.replace('https://', '')}</p>
      <div className="button-row">
        <button className="button" onClick={() => copy(url, words.copied)}>{words.copy}</button>
        <a className="button second" href={whatsapp} target="_blank" rel="noopener">{words.whatsapp}</a>
      </div>
      <p className="fine">{words.note}</p>
    </Popup>
  )
}

// Written for the people who look after the data, so it's always in English
function issueUrl(seat, { kind, detail, source }) {
  const change = en.suggest.kinds[kind]
  const title = `[${seat.code}] ${change} for ${seat.seat}`
  const body = `Seat: ${seat.code} ${seat.seat}, ${seat.state}
Representative: ${seat.name ?? 'Vacant'}
What should change: ${change}
Correct detail: ${detail}
Source: ${source}
`
  return `${REPO_URL}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`
}

function SuggestPopup({ seat, kind, ...popup }) {
  const words = useLanguage().text.suggest
  const send = (event) => {
    event.preventDefault()
    const answers = Object.fromEntries(new FormData(event.currentTarget))
    window.open(issueUrl(seat, answers), '_blank', 'noopener')
  }
  return (
    <Popup title={words.title} {...popup}>
      <p>{words.seat(seat)}</p>
      <form className="suggest" onSubmit={send}>
        <fieldset>
          <legend>{words.kind}</legend>
          <div className="chips">
            {Object.entries(words.kinds).map(([value, label]) => (
              <label key={value}>
                <input type="radio" name="kind" value={value} defaultChecked={value === kind} />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label>
          {words.detail}
          <input name="detail" required maxLength="500" autoComplete="off" placeholder={words.detailHint} />
        </label>
        <label>
          {words.source}
          <input name="source" maxLength="500" autoComplete="off" placeholder={words.sourceHint} />
        </label>
        <button className="button">{words.send}</button>
      </form>
      <p className="fine">{words.note}</p>
    </Popup>
  )
}
