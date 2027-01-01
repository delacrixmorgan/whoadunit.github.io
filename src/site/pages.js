// Every page on the site. The build makes one HTML file for each, and the
// sitemap comes from the same list. pagesIn() gives the list in one language, with
// addresses that don't include the language: render.jsx adds that. This file loads all 822 seats, so only the
// build should import it, never code that runs in the browser.
import releases from '../data/changes.json'
import seats from '../data/seats.json'
import { TEXT } from './language.jsx'
import { openState, seatPath, slug, statePath } from './seat.js'

// West to east, the order used in lists
const STATES = [
  'Perlis', 'Kedah', 'Penang', 'Perak', 'Kelantan', 'Terengganu', 'Pahang', 'Selangor',
  'Kuala Lumpur', 'Putrajaya', 'Negeri Sembilan', 'Malacca', 'Johor', 'Labuan', 'Sabah', 'Sarawak',
]

const helpPath = (state) => `/help/${slug(state)}/`

const seatsIn = (state, level) => seats.filter((s) => s.state === state && s.level === level)

// The kinds of contact detail we ask people to help with
const KINDS = ['phone', 'email', 'address']
const missingKinds = (seat) => KINDS.filter((kind) => !seat[kind]?.length)

// Seats someone holds. A vacant seat has nobody to contact, so nothing is missing.
const heldIn = (state) => seats.filter((s) => s.state === state && s.name)
const missingIn = (state) => heldIn(state).reduce((n, seat) => n + missingKinds(seat).length, 0)

// Every state, the one missing the most first
const gaps = STATES.map((state) => ({
  name: state,
  path: helpPath(state),
  missing: missingIn(state),
  wanted: heldIn(state).length * KINDS.length,
})).sort((a, b) => b.missing - a.missing)

const missingTotal = gaps.reduce((n, state) => n + state.missing, 0)

const toRelated = (seat) => ({ path: seatPath(seat), name: seat.name, seat: seat.seat })

// An MP's page also lists the neighbourhoods in each ADUN seat
const withAreas = (seat) => ({ ...toRelated(seat), areas: seat.areas })

// Details copied from the same person's other seat link to that seat's page
const withSamePerson = ({ sameAs, ...source }) =>
  sameAs ? { ...source, same: toRelated(seats.find((s) => s.code === sameAs)) } : source

const counts = (state) => ({ state, mps: seatsIn(state, 'mp').length, aduns: seatsIn(state, 'adun').length })

// What the floor plan shows, and the title each state's page has
const planIn = (words) =>
  STATES.map((state) => {
    const { mps, aduns } = counts(state)
    return { name: state, path: statePath(state), title: words.state.title(counts(state)), mps, aduns }
  })

const statePage = (state, words, plan) => ({
  path: statePath(state),
  title: words.state.title(counts(state)),
  description: words.state.description(counts(state)),
  states: plan,
  open: openState(seats, state),
})

function seatPage(seat, words) {
  const related = seats.filter(
    (s) => s.federalCode === seat.federalCode && s.level !== seat.level,
  )
  const known = KINDS.filter((kind) => seat[kind]?.length)
  return {
    path: seatPath(seat),
    title: words.seat.title(seat),
    description: words.seat.description(seat, { known, related: related.length > 0 }),
    seat: { ...seat, sources: seat.sources.map(withSamePerson) },
    related: related.map(seat.level === 'mp' ? withAreas : toRelated),
  }
}

function helpPage(state, words) {
  const missing = missingIn(state)
  return {
    path: helpPath(state),
    title: words.stateHelp.title(state),
    description: words.stateHelp.description(state, missing),
    help: {
      state,
      held: heldIn(state).length,
      missing,
      seats: heldIn(state)
        .map(({ code, level, seat, state, name, ...rest }) => ({ code, level, seat, state, name, missing: missingKinds(rest) }))
        .filter((seat) => seat.missing.length),
    },
  }
}

// One release's changes, in the order they're listed: empty seats with MPs first,
// contact details with the most added first, corrected names, then new representatives.
function changesIn({ date, changes }) {
  const only = (type) => changes.filter((change) => change.type === type)
  const withSeat = ({ type, code, was, now, electedOn }) => {
    const seat = seats.find((s) => s.code === code)
    return { type, date: electedOn ?? date, path: seatPath(seat), level: seat.level, seat: seat.seat, state: seat.state, was, now }
  }
  const vacant = only('vacant').map(withSeat)
  return {
    vacant: ['mp', 'adun'].flatMap((level) => vacant.filter((change) => change.level === level)),
    contact: only('contact')
      .map((change) => ({ ...change, date, path: statePath(change.state) }))
      .sort((a, b) => b.details - a.details),
    spelling: only('spelling').map(withSeat),
    new: only('new').map(withSeat),
  }
}

// The homepage shows two of each from the newest release, with new representatives
// from two different elections where there are any
function latestChanges() {
  const { vacant, contact, new: elected } = changesIn(releases[0])
  const earlier = elected.filter((change) => change.date < elected[0].date)
  return {
    date: releases[0].date,
    details: contact.reduce((n, change) => n + change.details, 0),
    changes: [vacant, contact, elected, earlier].flatMap((changes) => changes.slice(0, 2)),
  }
}

// What the homepage needs to show and search seats. The rest, such as office
// addresses and sources, is only on each seat's own page.
const forBrowser = ({ code, level, federalCode, seat, state, name, party, phone, email, areas }) => ({
  code, level, federalCode, seat, state, name, party, phone, email, areas,
  ...(level === 'mp' && { hasAdun: seatsIn(state, 'adun').length > 0 }),
})

/** The seats.json file, fetched when someone starts to search. */
export const searchData = seats.map(forBrowser)

const seatByCode = (code) => searchData.find((seat) => seat.code === code)

// In the homepage's HTML. The browser swaps it for a random one: see Home.jsx.
const EXAMPLE = seatByCode('SGR-N35')
// Listed after "Or try"
const SUGGESTIONS = ['SGR-N35', 'JHR-N46', 'P118'].map(seatByCode)

const mpTotal = seats.filter((s) => s.level === 'mp').length
const adunTotal = seats.length - mpTotal

// Seats nobody holds, MPs first
const vacant = ['mp', 'adun'].flatMap((level) =>
  seats.filter((s) => s.level === level && !s.name).map(({ code, level, seat, state }) => ({ code, level, seat, state })))

// How complete and recent the data is, for the pages that explain it
const progress = {
  mps: mpTotal,
  aduns: adunTotal,
  checked: seats.filter((s) => s.lastChecked).length,
  checkedOn: seats.map((s) => s.lastChecked).filter(Boolean).sort().at(-1),
  mpsUnchecked: seats.filter((s) => s.level === 'mp' && !s.lastChecked).length,
  missingTotal,
}
export const dataFacts = { ...progress, seats: seats.length, updatedOn: releases[0].date }

// The state in each seat's code, by its MP seat, for old links that didn't include it
export const seatPrefixes = Object.fromEntries(
  seats.filter((s) => s.level === 'adun').map((s) => [s.federalCode, s.code.split('-')[0]]),
)

// Not in the page list, as it has no address of its own
export const notFoundPage = (lang) => ({ lang, path: '/404.html', ...TEXT[lang].pages.notFound, notFound: true })

/** Every page in one language. */
export function pagesIn(lang) {
  const words = TEXT[lang].pages
  const plan = planIn(words)
  const pages = [
    {
      path: '/',
      ...words.home,
      example: { mp: seatByCode(EXAMPLE.federalCode), adun: EXAMPLE, aduns: [] },
      suggestions: SUGGESTIONS.map(({ code, seat }) => ({ code, label: seat })),
      seatCount: seats.length,
      states: plan,
      updates: latestChanges(),
      gaps,
      missingTotal,
    },
    {
      path: '/states/',
      title: words.states.title,
      description: words.states.description({ mps: mpTotal, aduns: adunTotal }),
      states: plan,
      open: null, // Unless the visitor has saved their own
      overview: { mps: mpTotal, aduns: adunTotal, vacant },
    },
    ...STATES.map((state) => statePage(state, words, plan)),
    ...seats.map((seat) => seatPage(seat, words)),
    {
      path: '/updates/',
      ...words.updates,
      changes: releases.flatMap((release) => Object.values(changesIn(release)).flat()),
    },
    { path: '/help/', ...words.help, gaps, missingTotal },
    ...STATES.map((state) => helpPage(state, words)),
    {
      path: '/about/',
      ...words.about,
      about: progress,
    },
    {
      path: '/data/',
      title: words.data.title,
      description: words.data.description(dataFacts),
      data: dataFacts,
    },
  ]
  return pages.map((page) => ({ lang, ...page }))
}
