import { hydrateRoot } from 'react-dom/client'
import Page from './site/Page.jsx'

// Every page arrives complete from the build. This makes its buttons work.
const page = JSON.parse(document.getElementById('page-data').textContent)
hydrateRoot(document.getElementById('root'), <Page page={page} />)
