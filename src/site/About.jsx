// What MPs and ADUNs do, where the data comes from and how it's checked.
import { REPO_URL } from './config.js'
import { useLanguage } from './language.jsx'

export default function About(numbers) {
  const { text, href } = useLanguage()
  const words = text.about
  return (
    <div className="view wrap about">
      <h1>{words.title}</h1>
      <p className="lead">{words.lead}</p>
      <div className="about-columns">
        <Role level="mp" numbers={numbers} />
        <Role level="adun" numbers={numbers} />
      </div>
      <Part {...words.together} to={href('/#who')} />
      <div className="about-columns">
        {/* Old links to /methodology come here */}
        <Part {...words.sources} id="sources" to={href('/data/')} />
        <Part {...words.checks} body={words.checks.body(numbers)} to={href('/updates/')} />
        <Part {...words.mistakes} body={words.mistakes.body(numbers)} to={href('/help/')} />
        <Part {...words.reuse} to={REPO_URL} />
      </div>
    </div>
  )
}

function Role({ level, numbers }) {
  const { title, name, facts, ask } = useLanguage().text.about[level]
  return (
    <section className={`panel role ${level}`}>
      <h2>{title}</h2>
      <p className="quiet">{name}</p>
      <ul>{facts(numbers).map((fact) => <li key={fact}>{fact}</li>)}</ul>
      <p><b>{ask}</b></p>
    </section>
  )
}

function Part({ id, title, body, link, to }) {
  return (
    <section className="panel" id={id}>
      <h2>{title}</h2>
      {body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {to && <p><a href={to}>{link}</a></p>}
    </section>
  )
}
