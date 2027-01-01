// The visitor's own seat, kept only on their device. We save the seat's code, not
// the people, so whoever holds it now is always shown.
export const SAVED_KEY = 'whoadunit-reps'

export function readSaved() {
  try {
    return localStorage.getItem(SAVED_KEY)
  } catch {
    return null
  }
}

// A script that runs before the page is drawn. It hides what we show everyone from
// someone who has saved their own, until theirs is ready. See .returning in site.css.
export const HIDE_WHILE_RETURNING = `try{if(localStorage.getItem('${SAVED_KEY}'))document.documentElement.classList.add('returning')}catch{}`

// The same for the homepage's built-in example, until a random one replaces it. If
// that takes too long, the built-in one is shown in the meantime. See .picking in site.css.
export const HIDE_EXAMPLE = `(function(c){c.add('picking');setTimeout(function(){c.remove('picking')},4000)})(document.documentElement.classList)`

export const doneReturning = () => document.documentElement.classList.remove('returning', 'picking', 'new-language')

// Who the homepage is showing, handed to the homepage in the other language when the
// visitor changes to it. Kept for this tab only, and used once.
const SHOWN_KEY = 'whoadunit-shown'

export function handOver(lang, shown) {
  try {
    sessionStorage.setItem(SHOWN_KEY, JSON.stringify({ lang, shown }))
  } catch {
    // Then the other homepage starts afresh
  }
}

/** What was handed to the homepage in this language, or null. */
export function takeHandedOver(lang) {
  try {
    const handed = JSON.parse(sessionStorage.getItem(SHOWN_KEY))
    sessionStorage.removeItem(SHOWN_KEY)
    return handed?.lang === lang ? handed.shown : null
  } catch {
    return null
  }
}

/** Saves a seat code, or forgets it if given null. False if the browser blocks saving. */
export function writeSaved(code) {
  try {
    if (code) localStorage.setItem(SAVED_KEY, code)
    else localStorage.removeItem(SAVED_KEY)
    return true
  } catch {
    return false
  }
}
