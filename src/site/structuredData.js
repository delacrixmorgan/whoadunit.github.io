// Describes each page to search engines and other software, using schema.org's names.
// It only repeats what the page itself says. Used by the build, never in the browser.
import { FILES, LANGUAGES, LICENCE_URL, REPO_URL, SITE_NAME, fullUrl, inLanguage } from './config.js'
import { TEXT } from './language.jsx'
import { statePath } from './seat.js'

const HOME = fullUrl('/')

/** What's on a page, as an object to put in its head, or null if there's nothing to add. */
export function structuredData(page) {
  const words = TEXT[page.lang]
  const urlOf = (path) => fullUrl(inLanguage(page.lang, path))
  const things = [
    page.path === '/' && website(page),
    page.seat && seatPage(page, words, urlOf),
    page.data && dataset(page, words, urlOf),
    page.path !== '/' && trail(page, words, urlOf),
  ].filter(Boolean)
  return { '@context': 'https://schema.org', '@graph': things }
}

const website = ({ description }) => ({
  '@type': 'WebSite',
  '@id': `${HOME}#website`,
  name: SITE_NAME,
  url: HOME,
  description,
  inLanguage: Object.keys(LANGUAGES),
})

function seatPage({ lang, path, title, seat }, words, urlOf) {
  const url = urlOf(path)
  return {
    '@type': 'WebPage',
    '@id': url,
    url,
    name: title,
    description: words.profile.holder(seat),
    inLanguage: lang,
    isPartOf: { '@id': `${HOME}#website` },
    ...(seat.lastChecked && { lastReviewed: seat.lastChecked }),
    ...(seat.name && { mainEntity: person(seat, words, url) }),
  }
}

// Empty fields are left out, as an empty one would say they have none
function person(seat, words, url) {
  const { job, assembly } = words.pages.seat
  const links = [...seat.facebook, ...seat.instagram, ...seat.x, ...seat.website]
  return {
    '@type': 'Person',
    '@id': `${url}#person`,
    name: seat.name,
    jobTitle: job[seat.level],
    description: words.profile.holder(seat),
    worksFor: { '@type': 'GovernmentOrganization', name: assembly[seat.level](seat.state) },
    // "IND" means they belong to no party
    ...(seat.party !== 'IND' && { affiliation: { '@type': 'Organization', name: seat.party } }),
    ...(seat.phone.length && { telephone: seat.phone }),
    ...(seat.email.length && { email: seat.email }),
    ...(seat.address && { address: seat.address.split('; ') }),
    ...(links.length && { sameAs: links }),
  }
}

function dataset({ lang, path, description, data }, words, urlOf) {
  const file = (name, format) => ({ '@type': 'DataDownload', encodingFormat: format, contentUrl: fullUrl(name) })
  return {
    '@type': 'Dataset',
    '@id': `${fullUrl('/data/')}#dataset`,
    name: words.pages.data.name,
    description,
    url: urlOf(path),
    inLanguage: lang,
    dateModified: data.updatedOn,
    license: LICENCE_URL,
    isAccessibleForFree: true,
    spatialCoverage: 'Malaysia',
    creator: { '@type': 'Organization', name: SITE_NAME, url: HOME, sameAs: REPO_URL },
    distribution: [file(FILES.csv, 'text/csv'), file(FILES.json, 'application/json')],
  }
}

/** The pages above this one, which search engines can show in place of its address. */
function trail(page, words, urlOf) {
  const steps = [[SITE_NAME, '/']]
  const state = page.seat?.state ?? page.open?.name
  if (state) {
    steps.push([words.states.title, '/states/'], [words.stateName(state), statePath(state)])
    if (page.seat) steps.push([page.seat.seat, page.path])
  } else {
    if (page.help) steps.push([words.help.title, '/help/'])
    steps.push([page.title, page.path])
  }
  return {
    '@type': 'BreadcrumbList',
    itemListElement: steps.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: urlOf(path) })),
  }
}
