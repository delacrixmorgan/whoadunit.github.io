// Small facts about a seat, safe to use in the build and in the browser.

export const seatPath = (seat) => `/rep/${seat.code}/`
export const statePath = (state) => `/states/${slug(state)}/`
export const slug = (state) => state.toLowerCase().replaceAll(' ', '-')
export const telLink = (phone) => `tel:${phone.replace(/[^\d+]/g, '')}`

/** A state's seats, grouped into areas: each MP seat with the ADUN seats inside it. */
export function openState(seats, name) {
  const inState = seats.filter((seat) => seat.state === name)
  const brief = ({ code, seat, name }) => ({ code, seat, name })
  return {
    name,
    areas: inState.filter((seat) => seat.level === 'mp').map((mp) => ({
      mp: brief(mp),
      aduns: inState.filter((seat) => seat.level === 'adun' && seat.federalCode === mp.code).map(brief),
    })),
  }
}
