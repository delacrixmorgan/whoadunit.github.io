import { useT } from '../i18n/LanguageContext.jsx'

// Small controlled EN/BM pill that localises a single email-template widget,
// independent of the global site language. Lives inside the vivid window-chrome
// bar, so it inverts the nav toggle: translucent-paper track, paper thumb.
export default function TemplateLangToggle({ lang, setLang }) {
  const t = useT()
  return (
    <div
      className="etm-lang"
      role="group"
      aria-label={t('common.language')}
      data-lang={lang}
    >
      <span className="etm-lang-thumb" aria-hidden="true" />
      <button
        type="button"
        className={`etm-lang-btn ${lang === 'en' ? 'is-active' : ''}`}
        aria-pressed={lang === 'en'}
        onClick={() => setLang('en')}
      >EN</button>
      <button
        type="button"
        className={`etm-lang-btn ${lang === 'ms' ? 'is-active' : ''}`}
        aria-pressed={lang === 'ms'}
        onClick={() => setLang('ms')}
      >BM</button>
    </div>
  )
}
