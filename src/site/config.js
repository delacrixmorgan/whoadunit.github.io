// The one place the site's address is set. To move to another address, such as
// https://whoadunit.my/, change this line. Keep the slash at the end.
export const SITE_URL = 'https://delacrixmorgan.github.io/whoadunit.github.io/'

export const SITE_NAME = 'Whoadunit'

// Where suggested changes are posted as issues
export const REPO_URL = 'https://github.com/delacrixmorgan/whoadunit.github.io'

export const LICENCE_URL = 'https://www.gnu.org/licenses/gpl-3.0.html'

// Files anyone can download. Others link to these, so don't change them.
export const FILES = {
  csv: '/data/representatives.csv',
  json: '/data/representatives.json',
  guide: '/llms.txt', // For AI tools
}

// The folder the site sits in: "/whoadunit.github.io/" today, "/" on its own domain.
export const BASE = new URL(SITE_URL).pathname

// English pages are at "/" and Malay ones at "/ms/". `locale` is for shared links.
export const LANGUAGES = {
  en: { name: 'English', folder: '', locale: 'en_MY' },
  ms: { name: 'Bahasa Malaysia', folder: '/ms', locale: 'ms_MY' },
}

/** A page's address in a language: "/states/" → "/ms/states/" */
export const inLanguage = (lang, path) => LANGUAGES[lang].folder + path

/** A page's title as browsers and search engines show it. */
export const withSiteName = (title) => (title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`)

/** A link within the site: "/seats.json" → "/whoadunit.github.io/seats.json". For pages, use the one from useLanguage(). */
export const href = (path) => BASE + path.slice(1)

/** The full address, for search engines and sharing. */
export const fullUrl = (path) => SITE_URL + path.slice(1)
