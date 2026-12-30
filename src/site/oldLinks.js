// Sends old-site addresses to the new pages. None of them has a file, so GitHub
// Pages answers with 404.html, which runs this before anything is drawn.

/**
 * The new path for an old one, or null if it isn't an old address.
 * `prefixes` gives the state in a seat's code from its MP seat: { P145: 'JHR' }
 * This is copied into 404.html as text, so it can't use anything outside itself.
 */
export function newPath(path, search, prefixes) {
  const [page, ...rest] = path.split('/').filter(Boolean)

  // /representative/2022/P145/N13, /profile/2022/P145/N13 and /seat/P145
  if (['representative', 'profile', 'seat'].includes(page)) {
    const [mp, adun] = page === 'seat' ? rest : rest.slice(1)
    if (!/^P\d{3}$/.test(mp)) return null
    if (!adun) return `/rep/${mp}/`
    return /^N\d{2}$/.test(adun) && prefixes[mp] ? `/rep/${prefixes[mp]}-${adun}/` : null
  }

  if (rest.length) return null

  // The old directory could be narrowed to one state: /find?state=Selangor
  if (page === 'find' || page === 'directory') {
    const state = new URLSearchParams(search).get('state')
    return state ? `/states/${state.replace('Federal Territory of ', '').toLowerCase().replaceAll(' ', '-')}/` : '/'
  }

  if (page === 'statistics') return '/'
  if (page === 'learn') return '/about/'
  if (page === 'methodology' || page === 'data-methodology') return '/about/#sources'
  if (page === 'volunteer') return '/help/'
  return null
}
