// Finds seats by neighbourhood, seat name, code or representative.

// Short forms and older spellings, each changed to one spelling. This happens to
// both the data and what people type, so either spelling finds the other.
const SPELLINGS = {
  kg: 'kampung', kpg: 'kampung', kmpg: 'kampung', kampong: 'kampung',
  tmn: 'taman',
  bdr: 'bandar', bndr: 'bandar',
  bkt: 'bukit',
  jln: 'jalan',
  sg: 'sungai', sgi: 'sungai', sungei: 'sungai',
  tg: 'tanjung', tjg: 'tanjung', tanjong: 'tanjung',
  tlk: 'teluk', telok: 'teluk',
  sek: 'seksyen', sec: 'seksyen', section: 'seksyen',
  gunong: 'gunung', ayer: 'air', ulu: 'hulu', lubok: 'lubuk', buloh: 'buluh', mesjid: 'masjid',
  timor: 'timur', puteh: 'putih', itam: 'hitam', kechil: 'kecil', changkat: 'cangkat', seri: 'sri',
  bahru: 'baru', baharu: 'baru', bharu: 'baru',
  melaka: 'malacca', 'pulau pinang': 'penang',
  kl: 'kuala lumpur', pj: 'petaling jaya', jb: 'johor baru', kk: 'kota kinabalu',
}
const SPELLING = new RegExp(`\\b(${Object.keys(SPELLINGS).join('|')})\\b`, 'g')

/** "Kg. Baharu" → "kampung baru", and "SS 2" or "ss2" → "ss2" */
export const normalise = (words) =>
  words
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f'’‘`]/g, '')
    .replace(/([a-z]+) (\d\w*) & (\d\w*)/g, '$1 $2 $1 $3') // "USJ 14 & 15" is USJ 14 and USJ 15
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/([a-z])(\d)/g, '$1 $2')
    .replace(SPELLING, (word) => SPELLINGS[word])
    .replace(/([a-z]) (?=\d)/g, '$1')
    .trim()

/** One entry for each thing a seat can be found by. */
export function buildIndex(seats) {
  const byCode = new Map(seats.map((seat) => [seat.code, seat]))
  const index = []

  for (const seat of seats) {
    const mp = byCode.get(seat.federalCode)
    // Extra words that narrow a search, such as "Taman Jaya Selangor"
    const around = ` ${normalise(`${seat.seat} ${mp.seat} ${seat.state}`)}`
    // A lower weight comes first when two entries match equally well
    // `kind` is what was matched: a seat, code, name or area
    const add = (label, kind, weight, ...keys) =>
      index.push({ seat, label, kind, weight, around, keys: keys.map(normalise) })

    add(seat.seat, 'seat', 0, seat.seat)

    const [, number] = seat.code.match(/([NP]\d+)$/)
    const unpadded = number.replace(/0+(?=\d)/, '')
    add(`${number} ${seat.seat}`, 'code', 1, number, unpadded, seat.code, seat.code.replace(number, unpadded), `${seat.state} ${number}`)

    if (seat.name) add(seat.name, 'name', 2, seat.name)

    // "Kuala Lumpur" finds all of its seats, as they have no neighbourhoods to search by
    if (seat.level === 'mp' && !seat.hasAdun) add(seat.seat, 'seat', 3, seat.state)

    const seen = new Set([normalise(seat.seat)])
    for (const area of seat.areas) {
      const key = normalise(area)
      if (seen.has(key)) continue
      seen.add(key)
      add(area, 'area', 1, area)
    }
  }
  return index
}

const EXACT = 0
const LOOSE = 6

// How well one entry matches, where lower is better and null is no match
function rank(entry, query, queryWords) {
  let best = null
  for (const key of entry.keys) {
    const spaced = ` ${key} `
    const at = key === query ? EXACT
      : spaced.startsWith(` ${query} `) ? 1
      : key.startsWith(query) ? 2
      : spaced.includes(` ${query} `) ? 3
      : spaced.includes(` ${query}`) ? 4
      : null
    if (at !== null && (best === null || at < best)) best = at
  }
  if (best !== null || queryWords.length === 1) return best

  // The same words in another order
  const own = ` ${entry.keys.join(' ')}`
  if (queryWords.every((word) => own.includes(` ${word}`))) return 5

  // Then the place followed by where it is: "Taman Jaya, Selangor". The more
  // words that belong to the place itself, the better.
  for (let n = queryWords.length - 1; n > 0; n--) {
    const place = queryWords.slice(0, n).join(' ')
    const inside = queryWords.slice(n).every((word) => entry.around.includes(` ${word}`))
    if (inside && own.includes(` ${place}`)) return LOOSE + (1 - n / queryWords.length)
  }
  return null
}

// While someone is partway through "kampong", also look for "kampung"
function unfinished(query) {
  const last = query.split(' ').at(-1)
  if (last.length < 3) return []
  const found = Object.keys(SPELLINGS)
    .filter((word) => word.startsWith(last) && !SPELLINGS[word].startsWith(last))
    .map((word) => query.slice(0, -last.length) + SPELLINGS[word])
  return [...new Set(found)]
}

/** The best matches, best first. Shows more than `max` only if more match exactly. */
export function search(index, typed, max = 7) {
  const query = normalise(typed)
  if (!query) return []

  const queries = [query, ...unfinished(query)].map((q) => [q, q.split(' ')])
  const hits = []
  for (const entry of index) {
    let best = null
    queries.forEach(([q, qWords], i) => {
      const at = rank(entry, q, qWords)
      if (at === null) return
      const score = at + (i ? 0.5 : 0)
      if (best === null || score < best) best = score
    })
    if (best !== null) hits.push({ entry, best, score: best * 10 + entry.weight + entry.keys[0].length / 100 })
  }

  if (!hits.length) {
    // "SS 2/24" is a street in SS 2, so look for SS 2
    const shorter = query.replace(/ \d\w*$/, '')
    if (shorter !== query) return search(index, shorter, max)
    // "georgetown" for "George Town"
    const joined = query.replaceAll(' ', '')
    if (joined.length < 5) return []
    return index.filter((entry) => entry.keys.some((key) => key.replaceAll(' ', '').startsWith(joined))).slice(0, max)
  }

  hits.sort((a, b) => a.score - b.score)
  // Loose matches are only worth showing when they're all there is, and then only the closest
  const limit = Math.max(LOOSE - 0.1, hits[0].best)
  const seen = new Set()
  const unique = hits.filter(({ entry, best }) => {
    if (best > limit) return false
    const id = `${entry.seat.code} ${entry.label}`
    return !seen.has(id) && seen.add(id)
  })
  const exact = unique.filter((hit) => hit.best === EXACT).length
  return unique.slice(0, Math.max(max, exact)).map((hit) => hit.entry)
}
