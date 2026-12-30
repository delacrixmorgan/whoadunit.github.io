import About from './About.jsx'
import Data from './Data.jsx'
import { HelpOut, StateHelp } from './HelpOut.jsx'
import Home from './Home.jsx'
import { LanguageProvider } from './language.jsx'
import Layout from './Layout.jsx'
import NotFound from './NotFound.jsx'
import Pieces from './Pieces.jsx'
import Profile from './Profile.jsx'
import States from './States.jsx'
import { EveryChange } from './Updates.jsx'

// One page, drawn the same way by the build and in the browser
export default function Page({ page }) {
  return (
    // A page that isn't found has no version in the other language, so that leads home
    <LanguageProvider lang={page.lang} path={page.notFound ? '/' : page.path}>
      <Layout>
        <Content page={page} />
      </Layout>
    </LanguageProvider>
  )
}

function Content({ page }) {
  if (page.path === '/') return <Home page={page} />
  if (page.seat) return <Profile seat={page.seat} related={page.related} />
  if (page.states) return <States page={page} />
  if (page.changes) return <EveryChange changes={page.changes} />
  if (page.gaps) return <HelpOut gaps={page.gaps} total={page.missingTotal} />
  if (page.help) return <StateHelp {...page.help} />
  if (page.data) return <Data {...page.data} />
  if (page.about) return <About {...page.about} />
  if (page.notFound) return <NotFound />
  if (import.meta.env.DEV && page.seats) return <Pieces seats={page.seats} />
}
