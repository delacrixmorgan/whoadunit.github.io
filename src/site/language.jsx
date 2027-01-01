// The language of the page being shown. It's set by the page's address, so every
// link stays in the same language until the visitor changes it.
import { createContext, useContext, useRef, useState } from 'react'
import * as config from './config.js'
import en from './text/en.js'
import ms from './text/ms.js'

export const TEXT = { en, ms }

const Language = createContext(null)

/**
 * text              the words in this language
 * href(path)        a link to a page in this language
 * fullUrl(path)     the same, as a full address for sharing
 * path, setPath     the page being shown, for the link to it in the other language
 * shown             who the homepage is showing, for that link to hand over
 */
export const useLanguage = () => useContext(Language)

export function LanguageProvider({ lang, path: firstPath, children }) {
  const [path, setPath] = useState(firstPath)
  const shown = useRef(null)
  const value = {
    lang,
    text: TEXT[lang],
    href: (path) => config.href(config.inLanguage(lang, path)),
    fullUrl: (path) => config.fullUrl(config.inLanguage(lang, path)),
    path,
    setPath,
    shown,
  }
  return <Language.Provider value={value}>{children}</Language.Provider>
}
