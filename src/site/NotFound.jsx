// Shown for any address that isn't a page. Old-site addresses never get this far:
// oldLinks.js sends them on first.
import { useLanguage } from './language.jsx'

export default function NotFound() {
  const { text, href } = useLanguage()
  const words = text.notFound
  return (
    <div className="view wrap not-found">
      <h1>{words.title}</h1>
      <p className="lead">{words.lead}</p>
      <div className="button-row">
        <a className="button" href={href('/')}>{words.home}</a>
        <a className="button second" href={href('/states/')}>{words.states}</a>
      </div>
    </div>
  )
}
