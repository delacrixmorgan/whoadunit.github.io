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

export const doneReturning = () => document.documentElement.classList.remove('returning', 'picking')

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
