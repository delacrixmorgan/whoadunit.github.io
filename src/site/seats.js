// All 822 seats, fetched separately so pages open quickly.
import { href } from './config.js'
import { buildIndex, search } from './search.js'
import { openState } from './seat.js'

let loading

/** Resolves to { find(typed), area(code), randomArea(), randomSeat(not), state(name) }. If it fails, the next call tries again. */
export function loadSeats() {
  loading ??= fetch(href('/seats.json'))
    .then((response) => {
      if (!response.ok) throw new Error(`seats.json: ${response.status}`)
      return response.json()
    })
    .then(prepare)
    .catch((error) => {
      loading = undefined
      throw error
    })
  return loading
}

function prepare(seats) {
  const byCode = new Map(seats.map((seat) => [seat.code, seat]))
  const index = buildIndex(seats)

  /** The MP for a seat, its ADUN if the seat is one, and every ADUN seat in the area. */
  const area = (code) => {
    const seat = byCode.get(code)
    if (!seat) return null
    return {
      mp: byCode.get(seat.federalCode),
      adun: seat.level === 'adun' ? seat : null,
      aduns: seats.filter((s) => s.level === 'adun' && s.federalCode === seat.federalCode),
    }
  }

  return {
    area,
    find: (typed) => search(index, typed),
    /** A state's seats, grouped by area. */
    state: (name) => openState(seats, name),
    /** Any ADUN and their MP. Skips areas where either seat is empty. */
    randomArea() {
      const held = seats.filter((s) => s.level === 'adun' && s.name && byCode.get(s.federalCode).name)
      return area(held[Math.floor(Math.random() * held.length)].code)
    },
    /** Any seat somebody holds, other than the one with the code `not`. */
    randomSeat(not) {
      const held = seats.filter((s) => s.name && s.code !== not)
      return held[Math.floor(Math.random() * held.length)]
    },
  }
}
