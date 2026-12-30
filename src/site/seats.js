// All 822 seats, fetched only when someone needs them so pages open quickly.
import { href } from './config.js'
import { buildIndex, search } from './search.js'
import { openState } from './seat.js'

let loading

/** Resolves to { find(typed), area(code), state(name) }. If it fails, the next call tries again. */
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
  return {
    find: (typed) => search(index, typed),
    /** A state's seats, grouped by area. */
    state: (name) => openState(seats, name),
    /** The MP for a seat, its ADUN if the seat is one, and every ADUN seat in the area. */
    area(code) {
      const seat = byCode.get(code)
      if (!seat) return null
      return {
        mp: byCode.get(seat.federalCode),
        adun: seat.level === 'adun' ? seat : null,
        aduns: seats.filter((s) => s.level === 'adun' && s.federalCode === seat.federalCode),
      }
    },
  }
}
