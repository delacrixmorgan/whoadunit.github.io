#!/usr/bin/env node
/**
 * gen-sitemap.js
 *
 * Generates public/sitemap.xml from the representative JSON data.
 * Includes static pages + every representative profile page.
 *
 * Usage:
 *   node public/data/scripts/gen-sitemap.js
 *
 * Or via npm script:
 *   npm run data:sitemap
 */

import { readFileSync, writeFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const BASE_URL = 'https://delacrixmorgan.github.io/whoadunit.github.io'
const DATA_FILE = join(__dirname, '../representatives_2022.json')
const OUT_FILE  = join(__dirname, '../../sitemap.xml')

const TODAY = new Date().toISOString().slice(0, 10)

// ── Static pages ──────────────────────────────────────────────────────────────
const staticPages = [
  { path: '/',             changefreq: 'weekly',  priority: '1.0' },
  { path: '/find',         changefreq: 'weekly',  priority: '0.9' },
  { path: '/learn',        changefreq: 'monthly', priority: '0.7' },
  { path: '/methodology',  changefreq: 'monthly', priority: '0.6' },
  { path: '/volunteer',    changefreq: 'monthly', priority: '0.5' },
]

// ── Load representative data ──────────────────────────────────────────────────
const seats = JSON.parse(readFileSync(DATA_FILE, 'utf8'))

const repUrls = []

for (const seat of seats) {
  const year = seat.mp?.electedYear ?? 2022

  // MP page
  if (seat.federalSeatCode) {
    repUrls.push({
      path: `/representative/${year}/${seat.federalSeatCode}`,
      changefreq: 'monthly',
      priority: '0.8',
    })
  }

  // ADUN pages
  for (const adun of seat.aduns ?? []) {
    if (seat.federalSeatCode && adun.stateSeatCode) {
      repUrls.push({
        path: `/representative/${adun.electedYear ?? year}/${seat.federalSeatCode}/${adun.stateSeatCode}`,
        changefreq: 'monthly',
        priority: '0.7',
      })
    }
  }
}

// ── Build XML ─────────────────────────────────────────────────────────────────
const allPages = [...staticPages, ...repUrls]

const urlEntries = allPages.map(({ path, changefreq, priority }) => `  <url>
    <loc>${BASE_URL}${path}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`).join('\n')

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`

writeFileSync(OUT_FILE, xml, 'utf8')
console.log(`✅  sitemap.xml written — ${allPages.length} URLs (${staticPages.length} static + ${repUrls.length} representative pages)`)
