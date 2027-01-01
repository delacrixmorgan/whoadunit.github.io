import { useId, useRef, useState } from 'react'
import { useLanguage } from './language.jsx'
import { loadSeats } from './seats.js'

/** The search box and its suggestions. Calls onPick(code) with the chosen seat. */
export default function Search({ typed, onType, onPick, describedBy }) {
  const words = useLanguage().text.search
  const [seats, setSeats] = useState(null)
  const [failed, setFailed] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const input = useRef()
  const listId = useId()

  const query = typed.trim()
  const showing = open && query.length >= 2
  const results = showing && seats ? seats.find(query) : []
  const message = !showing || results.length ? '' : failed ? words.failed : seats ? words.none(query) : words.loading

  const load = () => {
    if (seats) return
    setFailed(false)
    loadSeats().then(setSeats, () => setFailed(true))
  }

  const close = () => {
    setOpen(false)
    setActive(-1)
  }

  const pick = (result) => {
    onType(result.label)
    close()
    // Puts the on-screen keyboard away, so the tickets below can be seen
    if (window.matchMedia('(pointer: coarse)').matches) input.current.blur()
    onPick(result.seat.code)
  }

  const move = (step) => {
    setOpen(true)
    if (!results.length) return
    const next = active < 0 && step < 0 ? results.length - 1 : (active + step + results.length) % results.length
    setActive(next)
    document.getElementById(`${listId}-${next}`)?.scrollIntoView({ block: 'nearest' })
  }

  const onKeyDown = (event) => {
    if (event.nativeEvent.isComposing) return
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      move(event.key === 'ArrowDown' ? 1 : -1)
    } else if (event.key === 'Enter' && results.length) {
      event.preventDefault()
      pick(results[Math.max(active, 0)])
    } else if (event.key === 'Escape' && showing) {
      event.preventDefault() // Some browsers also clear the box
      close()
    }
  }

  return (
    <div className="search">
      <input
        ref={input}
        id="search" // Who to call links here
        role="combobox"
        aria-label={words.label}
        aria-describedby={describedBy}
        aria-expanded={results.length > 0}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={results[active] ? `${listId}-${active}` : undefined}
        autoComplete="off"
        autoCorrect="off"
        spellCheck="false"
        enterKeyHint="search"
        placeholder={words.placeholder}
        value={typed}
        onChange={(event) => {
          onType(event.target.value)
          setOpen(true)
          setActive(-1)
          load()
        }}
        onFocus={() => {
          input.current.select()
          load()
        }}
        onBlur={close}
        onKeyDown={onKeyDown}
      />
      {/* Pressing the list keeps focus in the box, so it doesn't close before the click */}
      <ul id={listId} role="listbox" aria-label={words.results} hidden={!results.length} onMouseDown={(event) => event.preventDefault()}>
        {results.map((result, i) => (
          <li
            key={`${result.seat.code} ${result.label}`}
            id={`${listId}-${i}`}
            role="option"
            aria-selected={i === active}
            onClick={() => pick(result)}
          >
            <b>{result.label}</b>
            <span>{words[result.kind](result.seat)}</span>
          </li>
        ))}
      </ul>
      {message && <p className="search-message" aria-hidden="true">{message}</p>}
      <p className="sr" role="status">{message || (results.length ? words.count(results.length) : '')}</p>
    </div>
  )
}
