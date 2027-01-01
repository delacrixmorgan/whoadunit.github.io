// Turns the page list into files. Used by prerender.js, for the build and the dev server.
import { renderToString } from 'react-dom/server'
import seats from '../data/seats.json'
import { BASE, LANGUAGES, SITE_NAME, fullUrl, inLanguage, withSiteName } from './config.js'
import { DOWNLOADS } from './downloads.js'
import { newPath } from './oldLinks.js'
import { notFoundPage, pagesIn, searchData, seatPrefixes } from './pages.js'
import Page from './Page.jsx'
import { structuredData } from './structuredData.js'

const addressOf = ({ lang, path }) => inLanguage(lang, path)

// Every page in every language, by its address
const byAddress = new Map(Object.keys(LANGUAGES).flatMap(pagesIn).map((page) => [addressOf(page), page]))

// For checking the shared pieces by eye. Not in the page list, so never built.
if (import.meta.env.DEV) {
  byAddress.set('/pieces/', { lang: 'en', path: '/pieces/', title: 'Shared pieces', description: '', seats })
}

function Head({ page }) {
  const title = withSiteName(page.title)
  const url = fullUrl(addressOf(page))
  const others = Object.keys(LANGUAGES).filter((lang) => lang !== page.lang)
  const image = fullUrl('/og-image.png')
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={page.description} />
      <link rel="canonical" href={url} />
      {Object.keys(LANGUAGES).map((lang) => (
        <link key={lang} rel="alternate" hrefLang={lang} href={fullUrl(inLanguage(lang, page.path))} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={fullUrl(page.path)} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content={LANGUAGES[page.lang].locale} />
      {others.map((lang) => <meta key={lang} property="og:locale:alternate" content={LANGUAGES[lang].locale} />)}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={page.description} />
      <meta name="twitter:image" content={image} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: asScript(structuredData(page)) }} />
    </>
  )
}

// "<" is escaped so nothing in the data can end the script tag early
const asScript = (data) => JSON.stringify(data).replaceAll('<', '\\u003c')

// What the browser needs to draw the same page again and make it interactive
const pageData = (page) =>
  `<script type="application/json" id="page-data">${asScript(page)}</script>
    `

// Runs first on the "not found" page. If the address is an old one, it hides the
// page and goes to the new address.
const sendOldLinksOn = `<script>
(function (l) {
  var to = (${newPath})(l.pathname.slice(${BASE.length - 1}), l.search, ${JSON.stringify(seatPrefixes)})
  if (!to) return
  document.documentElement.hidden = true
  l.replace(${JSON.stringify(BASE)} + to.slice(1))
})(window.location)
</script>
    `

// Changing language blends this page into the next. The style turns that on for every
// link, so the script turns it off when the next page is in the same language. The style
// has to be in the page itself: from site.css, it comes too late and nothing blends.
const blendLanguages = `<style>
@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }
</style>
    <script>
addEventListener('pageswap', function (event) {
  if (!event.viewTransition) return
  var malay = location.origin + ${JSON.stringify(`${BASE}ms/`)}
  var next = event.activation.entry.url
  if (next.startsWith(malay) === location.href.startsWith(malay)) event.viewTransition.skipTransition()
})
</script>
    `

// Runs before the page is drawn. Marks a page opened by changing language, so its
// tickets are there from the start and don't print again. See .new-language in site.css.
const markNewLanguage = `<script>
(function (from) {
  var site = location.origin + ${JSON.stringify(BASE)}
  var visit = performance.getEntriesByType('navigation')[0]
  if (!visit || visit.type !== 'navigate' || !from.startsWith(site)) return
  if (from.startsWith(site + 'ms/') !== location.href.startsWith(site + 'ms/')) document.documentElement.classList.add('new-language')
})(document.referrer)
</script>
    `

const fill = (template, page, head) =>
  // Functions, so a "$" in the content isn't treated as a replacement pattern
  template
    .replace('<html lang="en">', () => `<html lang="${page.lang}">`)
    .replace('<!--head-->', () => blendLanguages + markNewLanguage + head)
    .replace('<!--page-->', () => renderToString(<Page page={page} />))
    .replace('<!--data-->', () => pageData(page))

/** The HTML for one page, or null if there's no page at that path. */
export function renderPage(template, path) {
  const page = byAddress.get(path)
  return page ? fill(template, page, renderToString(<Head page={page} />)) : null
}

// GitHub Pages has one "not found" page for every address, so it holds the Malay
// version too. If the address is under /ms/, that's swapped in before anything is seen.
const malayNotFound = () => {
  const page = notFoundPage('ms')
  const change = `(function (d) {
  if (!location.pathname.startsWith(${JSON.stringify(`${BASE}ms/`)})) return
  d.documentElement.lang = 'ms'
  d.title = ${JSON.stringify(withSiteName(page.title))}
  d.getElementById('root').innerHTML = d.getElementById('malay').innerHTML
  d.getElementById('page-data').textContent = ${JSON.stringify(JSON.stringify(page))}
})(document)`
  return `<template id="malay">${renderToString(<Page page={page} />)}</template>
    <script>${change}</script>
    `
}

/** What any other address gets. GitHub Pages looks for it at 404.html. */
export function renderNotFound(template) {
  const page = notFoundPage('en')
  const withMalay = template.replace('<!--data-->', () => `<!--data-->${malayNotFound()}`)
  return fill(withMalay, page, `${sendOldLinksOn}<title>${withSiteName(page.title)}</title>`)
}

// Files that aren't pages: the data behind the homepage search, and the downloads
const files = { '/seats.json': () => JSON.stringify(searchData), ...DOWNLOADS }

/** What's in one of those files, or null if there's no such file. */
export const renderFile = (path) => (Object.hasOwn(files, path) ? files[path]() : null)

/** Every file the build adds, as [file name, content]. */
export function* renderSite(template) {
  for (const path of byAddress.keys()) yield [`${path.slice(1)}index.html`, renderPage(template, path)]
  for (const path of Object.keys(files)) yield [path.slice(1), renderFile(path)]
  yield ['sitemap.xml', sitemap()]
  yield ['robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${fullUrl('/sitemap.xml')}\n`]
  yield ['404.html', renderNotFound(template)]
}

const sitemap = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...byAddress.keys()].map((path) => `  <url><loc>${fullUrl(path)}</loc></url>`).join('\n')}
</urlset>
`
