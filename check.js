// Checks the finished site in dist/ before it goes live. Run it after a build:
//   npm run build && npm run check
// It stops the deploy if a page is missing, a link within the site is broken, a page
// doesn't list its own correct address, a download is incomplete, or one language has
// words the other doesn't.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { load } from 'cheerio'
import { FILES, LANGUAGES, SITE_URL, fullUrl, inLanguage } from './src/site/config.js'
import en from './src/site/text/en.js'
import ms from './src/site/text/ms.js'

const DIST = resolve(import.meta.dirname, 'dist')
const read = (file) => readFileSync(join(DIST, file), 'utf8')

const problems = []
const problem = (where, what) => problems.push(`${where}: ${what}`)

const seats = JSON.parse(readFileSync(resolve(import.meta.dirname, 'src/data/seats.json'), 'utf8'))

// Worked out from the seats, not from pages.js, so a page left out there is noticed
function expectedPaths() {
  const states = [...new Set(seats.map((seat) => seat.state.toLowerCase().replaceAll(' ', '-')))]
  const paths = [
    '/', '/states/', '/updates/', '/help/', '/about/', '/data/',
    ...states.flatMap((state) => [`/states/${state}/`, `/help/${state}/`]),
    ...seats.map((seat) => `/rep/${seat.code}/`),
  ]
  return Object.keys(LANGUAGES).flatMap((lang) => paths.map((path) => inLanguage(lang, path)))
}

/** The name of everything in a language's text, such as "home.lead" */
const wordsIn = (words, name = '') =>
  Object.entries(words).flatMap(([key, value]) =>
    value && typeof value === 'object' ? wordsIn(value, `${name}${key}.`) : `${name}${key}`)

const names = { 'en.js': new Set(wordsIn(en)), 'ms.js': new Set(wordsIn(ms)) }
for (const name of names['en.js']) if (!names['ms.js'].has(name)) problem('ms.js', `${name} is missing`)
for (const name of names['ms.js']) if (!names['en.js'].has(name)) problem('en.js', `${name} is missing`)

if (!existsSync(join(DIST, 'index.html'))) {
  console.error('There is no finished site to check. Run "npm run build" first.')
  process.exit(1)
}

const expected = expectedPaths()
const built = readdirSync(DIST, { recursive: true })
  .map((file) => `/${file.replaceAll('\\', '/')}`)
  .filter((file) => file.endsWith('/index.html'))
  .map((file) => file.slice(0, -'index.html'.length))

for (const path of expected) if (!built.includes(path)) problem(path, 'the page is missing')
for (const path of built) if (!expected.includes(path)) problem(path, 'this page isn’t expected. If it’s new, add it to check.js')

// Each page, and the parts of it a link can point to
const pages = new Map([...built, '/404.html'].map((path) => {
  const $ = load(read(path.endsWith('/') ? `${path}index.html` : path))
  return [path, { $, ids: new Set($('[id]').map((_, el) => el.attribs.id).get()) }]
}))

/** What's wrong with a link, or null if it works or leads to another site. */
function brokenLink(link, from) {
  const url = new URL(link, fullUrl(from))
  if (!['http:', 'https:'].includes(url.protocol) || url.origin !== new URL(SITE_URL).origin) return null
  if (!url.href.startsWith(SITE_URL)) return 'leads outside the site’s folder'

  const path = `/${decodeURI(url.pathname).slice(new URL(SITE_URL).pathname.length)}`
  const page = pages.get(path)
  if (!page) {
    if (pages.has(`${path}/`)) return 'needs a slash at the end'
    const file = join(DIST, path)
    return existsSync(file) && statSync(file).isFile() ? null : 'leads nowhere'
  }
  const id = decodeURIComponent(url.hash.slice(1))
  return id && !page.ids.has(id) ? `there’s no “${id}” on that page` : null
}

/** Every address in a page's structured data, however deep. */
const addressesIn = (value) => {
  if (typeof value === 'string') return value.startsWith(SITE_URL) ? [value] : []
  return value && typeof value === 'object' ? Object.values(value).flatMap(addressesIn) : []
}

const titles = new Map()
const stateHeadings = new Map()

for (const [path, { $ }] of pages) {
  const links = $('[href], [src]').map((_, el) => el.attribs.href ?? el.attribs.src).get()
  links.push(...$('meta[property="og:image"], meta[name="twitter:image"]').map((_, el) => el.attribs.content).get())
  for (const link of new Set(links)) {
    const broken = brokenLink(link, path)
    if (broken) problem(path, `the link ${link} ${broken}`)
  }

  // Only what's shown, as 404.html also holds its Malay version
  const headings = $('#root h1').length
  if (headings !== 1) problem(path, `has ${headings} main headings, not one`)
  if (path === '/404.html') continue

  const addresses = { canonical: $('link[rel="canonical"]').attr('href'), 'og:url': $('meta[property="og:url"]').attr('content') }
  for (const [name, address] of Object.entries(addresses)) {
    if (address !== fullUrl(path)) problem(path, `${name} is ${address ?? 'missing'}, not ${fullUrl(path)}`)
  }

  // Search engines ignore these unless both pages list each other
  const lang = path.startsWith('/ms/') ? 'ms' : 'en'
  if ($('html').attr('lang') !== lang) problem(path, `says its language is ${$('html').attr('lang')}, not ${lang}`)
  for (const other of Object.keys(LANGUAGES)) {
    const address = $(`link[rel="alternate"][hreflang="${other}"]`).attr('href')
    const right = fullUrl(inLanguage(other, path.slice(LANGUAGES[lang].folder.length)))
    if (address !== right) problem(path, `its ${LANGUAGES[other].name} version is ${address ?? 'missing'}, not ${right}`)
  }

  const title = $('title').first().text()
  if (!title) problem(path, 'has no title')
  else if (titles.has(title)) problem(path, `has the same title as ${titles.get(title)}`)
  titles.set(title, path)
  if (!$('meta[name="description"]').attr('content')) problem(path, 'has no description')

  // State pages share a layout, so check each one says which state it is
  if (path.includes('/states/')) {
    const heading = $('#root h1').text()
    if (stateHeadings.has(heading)) problem(path, `has the same heading as ${stateHeadings.get(heading)}`)
    stateHeadings.set(heading, path)
  }

  try {
    const data = JSON.parse($('script[type="application/ld+json"]').text())
    if (!data['@graph'].length) problem(path, 'has empty structured data')
    // "#person" and "#website" are names for things, not places on a page
    for (const address of new Set(addressesIn(data).map((each) => each.split('#')[0]))) {
      const broken = brokenLink(address, path)
      if (broken) problem(path, `its structured data has ${address}, which ${broken}`)
    }
  } catch {
    problem(path, 'has no structured data, or it can’t be read')
  }
}

// The downloads: every seat is there, and every address in them works
const downloaded = JSON.parse(read(FILES.json)).seats
const rows = read(FILES.csv).trim().split('\r\n').length - 1
if (downloaded.length !== seats.length) problem(FILES.json, `has ${downloaded.length} seats, not ${seats.length}`)
if (rows !== seats.length) problem(FILES.csv, `has ${rows} seats, not ${seats.length}`)
for (const { code, page } of downloaded) if (brokenLink(page, '/')) problem(FILES.json, `the page for ${code} ${brokenLink(page, '/')}`)
for (const [address] of read(FILES.guide).matchAll(/https?:[^\s)]+(?<![.,:])/g)) {
  const broken = brokenLink(address, '/')
  if (broken) problem(FILES.guide, `the link ${address} ${broken}`)
}

const listed = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1])
for (const path of expected) if (!listed.includes(fullUrl(path))) problem('sitemap.xml', `${path} is missing`)
if (listed.length !== expected.length) problem('sitemap.xml', `lists ${listed.length} pages, not ${expected.length}`)

if (problems.length) {
  console.error(`${problems.length} ${problems.length === 1 ? 'problem' : 'problems'} found:\n`)
  for (const line of problems.slice(0, 50)) console.error(`  ${line}`)
  if (problems.length > 50) console.error(`  and ${problems.length - 50} more`)
  process.exit(1)
}
console.log(`✓ ${built.length} pages checked: none missing, no broken links, every address correct`)
