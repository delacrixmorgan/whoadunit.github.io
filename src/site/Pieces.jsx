// Every shared piece on one page, for checking them by eye. Only at /pieces/ in
// `npm run dev`: the build leaves it out.
import { usePopups } from './Popups.jsx'
import Ticket from './Ticket.jsx'
import Tile from './Tile.jsx'

export default function Pieces({ seats }) {
  const { suggest, share, copy } = usePopups()
  const find = (code) => seats.find((seat) => seat.code === code)
  const longest = seats.reduce((a, b) => ((b.name ?? '').length > (a.name ?? '').length ? b : a))
  const adun = find('SGR-N35')
  return (
    <div className="view wrap" style={{ display: 'grid', gap: 40 }}>
      <Ticket seat={adun} heading="h1" />

      <section className="tickets" style={{ maxWidth: 611 }}>
        <Ticket seat={find('P106')} />
        <Ticket seat={adun} />
        <Ticket seat={find('P118')} />
        <Ticket seat={find('PLS-N03')} />
        <Ticket seat={find('P125')} />
        <Ticket seat={longest} />
      </section>

      <section className="panel">
        <h2>Buttons</h2>
        <div className="button-row">
          <button className="button" onClick={() => suggest(adun)}>Suggest a change</button>
          <button className="button second" onClick={() => share(adun)}>Share this profile</button>
          <button className="button small second" onClick={() => copy('03-79544724', 'Copied')}>Copy</button>
          <button className="button small add" onClick={() => suggest(adun, 'email')}>Add it</button>
        </div>
      </section>

      <section className="panel">
        <h2>Artwork</h2>
        <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fill, minmax(96px, 1fr))' }}>
          {seats.filter((_, i) => i % 23 === 0).map((seat) => (
            <div key={seat.code} style={{ aspectRatio: 1 }}><Tile seat={seat} /></div>
          ))}
        </div>
      </section>
    </div>
  )
}
