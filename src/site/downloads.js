// The files people and AI tools can download. Used by the build and the dev server.
// Field names are part of what others rely on, so add new ones but don't rename any.
import seats from '../data/seats.json'
import { FILES, LICENCE_URL, REPO_URL, SITE_NAME, fullUrl, inLanguage } from './config.js'
import { dataFacts } from './pages.js'
import { seatPath, statePath } from './seat.js'

const LEVELS = { mp: 'MP', adun: 'ADUN' }

// `gender` is left out. It was guessed from names, and the site never shows it.
const records = seats.map((seat) => ({
  code: seat.code,
  level: LEVELS[seat.level],
  seat: seat.seat,
  state: seat.state,
  federalCode: seat.federalCode,
  stateCode: seat.stateCode,
  vacant: !seat.name,
  name: seat.name,
  party: seat.party,
  electedOn: seat.electedOn,
  phone: seat.phone,
  email: seat.email,
  address: seat.address?.split('; ') ?? [],
  facebook: seat.facebook,
  instagram: seat.instagram,
  x: seat.x,
  website: seat.website,
  areas: [...new Set(seat.areas)],
  lastChecked: seat.lastChecked,
  // Details copied from the same person's other seat give that seat's page as the source
  sources: seat.sources.map(({ details, url, note, sameAs }) => ({
    details,
    url: url ?? fullUrl(seatPath({ code: sameAs })),
    ...(note && { note }),
  })),
  page: fullUrl(seatPath(seat)),
}))

const json = () =>
  JSON.stringify(
    {
      name: `${SITE_NAME}: every MP and ADUN in Malaysia`,
      about: fullUrl('/data/'),
      licence: LICENCE_URL,
      updatedOn: dataFacts.updatedOn,
      notes: [
        'level is "MP" (member of the federal Parliament) or "ADUN" (member of a state assembly).',
        'code belongs to the seat, not the person, and never changes. An ADUN seat is inside the MP seat whose code is its federalCode.',
        'When vacant is true, nobody holds the seat, so name, party and electedOn are null.',
        'An empty list or null means we do not have that detail. It does not mean there is none.',
        'lastChecked is when the contact details were last checked. Null means they have not been.',
        'areas is recorded for ADUN seats only. An MP’s areas are those of the ADUN seats with the same federalCode.',
      ],
      seats: records,
    },
    null,
    1,
  )

const cell = (value) => (/[",\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value)

const asText = (key, value) => {
  if (key === 'sources') {
    return value.map(({ details, url, note }) => `${details.join(', ')}: ${url}${note ? ` (${note})` : ''}`).join('; ')
  }
  return Array.isArray(value) ? value.join('; ') : String(value ?? '')
}

// Starts with a marker that tells Excel the file is UTF-8, so names show correctly
const csv = () => {
  const rows = records.map((record) => Object.entries(record).map(([key, value]) => cell(asText(key, value))).join(','))
  return `\uFEFF${[Object.keys(records[0]).join(','), ...rows].join('\r\n')}\r\n`
}

const states = [...new Set(seats.map((seat) => seat.state))]
const { seats: seatCount, mps, aduns, checked, mpsUnchecked, missingTotal, updatedOn } = dataFacts

// Follows the format at llmstxt.org
const guide = () => `# ${SITE_NAME}

> Who represents each part of Malaysia, and how to contact them: ${mps} members of Parliament (MPs) and ${aduns} state assembly members (ADUNs). Run by volunteers, and not connected to any party or government body. Data last updated ${updatedOn}.

Every page is plain HTML and can be read without JavaScript.

## Finding a representative

- Each seat has one page that never changes address, even after an election. MP seats use the federal code, such as ${fullUrl('/rep/P106/')}. ADUN seats use a state prefix and the state code, such as ${fullUrl('/rep/SGR-N35/')}.
- To look up a neighbourhood, search the \`areas\` field in the JSON or CSV file. The ADUN seat it belongs to gives the MP seat in \`federalCode\`. A name can appear in more than one seat, so check the state too.
- Kuala Lumpur, Putrajaya and Labuan have MPs but no ADUNs, and we don't have their neighbourhoods.
- The same pages in Malay are under ${fullUrl(inLanguage('ms', '/'))}.

## Before quoting the data

- Give the date in "Last checked" with any contact detail. ${checked} of ${seatCount} seats have been checked, and ${mpsUnchecked} of the ${mps} MP seats have not.
- ${missingTotal} phone numbers, emails and office addresses are missing. A missing detail means we don't have it, not that there is none.
- A vacant seat has no representative. Don't name the previous one as the current one.

## Data

- [Every seat, JSON](${fullUrl(FILES.json)}): all ${seatCount} seats with contact details, neighbourhoods, sources and check dates
- [Every seat, CSV](${fullUrl(FILES.csv)}): the same data as a spreadsheet
- [About the data](${fullUrl('/data/')}): what's included, and the licence (GPL v3)

## Pages

- [What MPs and ADUNs do](${fullUrl('/about/')}): the difference between them, and how the data is collected and checked
- [What changed recently](${fullUrl('/updates/')}): new representatives, vacant seats and corrections
- [All states](${fullUrl('/states/')}): totals and vacant seats

## States

${states.map((state) => `- [${state}](${fullUrl(statePath(state))})`).join('\n')}

## Optional

- [Missing contact details](${fullUrl('/help/')})
- [Source code](${REPO_URL})
`

/** Each file's name and what makes it. */
export const DOWNLOADS = { [FILES.json]: json, [FILES.csv]: csv, [FILES.guide]: guide }
