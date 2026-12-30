// Where to download the data, what's in it and how far to trust it.
import { FILES, href as link } from './config.js'
import { useLanguage } from './language.jsx'

export default function Data(facts) {
  const { text, href } = useLanguage()
  const { title, lead, files, inside, care, reuse } = text.data
  return (
    <div className="view wrap about">
      <h1>{title}</h1>
      <p className="lead">{lead(facts)}</p>
      <div className="about-columns">
        <section className="panel">
          <h2>{files.title}</h2>
          <div className="button-row">
            <a className="button" href={link(FILES.csv)} download>{files.csv}</a>
            <a className="button second" href={link(FILES.json)} download>{files.json}</a>
          </div>
          {files.body(facts).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>
        <section className="panel inside">
          <h2>{inside.title}</h2>
          <ul>{inside.items.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
        <section className="panel">
          <h2>{care.title}</h2>
          {care.body(facts).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <p><a href={href('/help/')}>{care.link}</a></p>
        </section>
        <section className="panel">
          <h2>{reuse.title}</h2>
          {reuse.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <p><a href={link(FILES.guide)}>{reuse.link}</a></p>
        </section>
      </div>
    </div>
  )
}
