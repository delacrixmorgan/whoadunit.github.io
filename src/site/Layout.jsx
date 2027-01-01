import { LANGUAGES, href as link, inLanguage } from './config.js'
import { useLanguage } from './language.jsx'
import Logo from './Logo.jsx'
import { PopupsProvider } from './Popups.jsx'
import { handOver } from './saved.js'

// The header, footer and pop-ups around every page
export default function Layout({ children }) {
  const { text, href } = useLanguage()
  const { nav } = text
  return (
    <PopupsProvider>
      <a className="skip button" href="#main">{nav.skip}</a>
      <header className="site-header">
        <div className="wrap">
          <a className="logo" href={href('/')}><Logo /></a>
          <nav aria-label={nav.label}>
            <a href={href('/#who')}>{nav.who}</a>
            <a href={href('/#updates')}>{nav.updates}</a>
            <a href={href('/states/')}>{nav.states}</a>
            <a href={href('/#help')}>{nav.help}</a>
          </nav>
          <OtherLanguage />
        </div>
      </header>
      <main id="main" tabIndex="-1">{children}</main>
      <footer className="site-footer">
        <div className="wrap">
          <p>{text.footer}</p>
          <p className="footer-links">
            <a href={href('/about/')}>{text.about.title}</a>
            <a href={href('/data/')}>{text.data.title}</a>
          </p>
        </div>
      </footer>
    </PopupsProvider>
  )
}

/** Links to this same page in the other language. */
function OtherLanguage() {
  const { lang, path, shown } = useLanguage()
  const other = Object.keys(LANGUAGES).find((each) => each !== lang)
  return (
    <a
      className="other-language"
      href={link(inLanguage(other, path))}
      lang={other}
      hrefLang={other}
      onClick={() => shown.current && handOver(other, shown.current)}
    >
      {LANGUAGES[other].name}
    </a>
  )
}
