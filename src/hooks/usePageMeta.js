import { useEffect } from 'react'

const SITE_NAME = 'Whoadunit'
const BASE_URL = 'https://delacrixmorgan.github.io/whoadunit.github.io'

function setMeta(selector, value) {
  let el = document.querySelector(selector)
  if (!el) return
  if (el.hasAttribute('content')) el.setAttribute('content', value)
}

function setCanonical(url) {
  let el = document.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', url)
}

function setStructuredData(json) {
  const id = 'ld-json-page'
  let el = document.getElementById(id)
  if (!el) {
    el = document.createElement('script')
    el.setAttribute('type', 'application/ld+json')
    el.setAttribute('id', id)
    document.head.appendChild(el)
  }
  el.textContent = JSON.stringify(json)
}

function removeStructuredData() {
  const el = document.getElementById('ld-json-page')
  if (el) el.remove()
}

/**
 * Sets page-level <title>, meta description, Open Graph, Twitter Card,
 * canonical URL, and an optional JSON-LD structured data block.
 *
 * @param {object} options
 * @param {string} options.title        - Page title (SITE_NAME appended if not present)
 * @param {string} options.description  - Meta description
 * @param {object} [options.structuredData] - Optional schema.org JSON-LD object
 */
export function usePageMeta({ title, description, structuredData }) {
  useEffect(() => {
    const fullTitle = title.includes(SITE_NAME) ? title : `${title} — ${SITE_NAME}`
    const canonicalUrl = `${BASE_URL}${window.location.pathname}`

    document.title = fullTitle
    setMeta('meta[name="description"]', description)
    setMeta('meta[property="og:title"]', fullTitle)
    setMeta('meta[property="og:description"]', description)
    setMeta('meta[property="og:url"]', canonicalUrl)
    setMeta('meta[name="twitter:title"]', fullTitle)
    setMeta('meta[name="twitter:description"]', description)
    setCanonical(canonicalUrl)

    if (structuredData) {
      setStructuredData(structuredData)
    } else {
      removeStructuredData()
    }
  }, [title, description, structuredData])
}
