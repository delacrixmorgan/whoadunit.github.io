// The artwork for a seat. One quarter is drawn from the seat code, then mirrored
// four ways. The same code always gives the same pattern, so changing the order
// of the random() calls below would redraw every seat.

const COLOURS = {
  mp: { base: 'var(--leaf)', shapes: ['var(--leaf-dark)', 'var(--leaf-light)', 'var(--gold)', 'var(--paper)'] },
  adun: { base: 'var(--violet)', shapes: ['var(--violet-dark)', 'var(--violet-light)', 'var(--gold)', 'var(--paper)'] },
}

// Places in the lists above. The light shade and paper are too alike to see one on the other.
const PALE = [1, 3]
const blends = (a, b) => a === b || (PALE.includes(a) && PALE.includes(b))

const ONCE = ['1 1']
const MIRRORED = ['1 1', '-1 1', '1 -1', '-1 -1']

// Random numbers from 0 to 1 that are always the same for the same code
function randomFrom(code) {
  let seed = 2166136261
  for (const letter of code) seed = Math.imul(seed ^ letter.charCodeAt(0), 16777619)
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const circle = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`

// The shapes, back to front, with 0,0 at the centre of the tile
function draw(code, colours) {
  const random = randomFrom(code)
  const between = (min, max) => min + random() * (max - min)
  const shapes = []
  // `under` is the colours the shape sits on. If its own colour would be lost against
  // them, it takes the next one that shows. With two or fewer, there always is one.
  const add = (d, under = [], copies = MIRRORED) => {
    let colour = Math.floor(random() * 4)
    while (under.some((other) => blends(colour, other))) colour = (colour + 1) % 4
    shapes.push({ d, copies, fill: colours[colour] })
    return colour
  }

  const middle = add(circle(0, 0, between(30, 48)), [], ONCE)
  const corners = add(circle(50, 50, between(12, 32)))

  const near = between(14, 28)
  const far = between(30, 48)
  const petals = add(`M0 0Q${far} ${near} 50 50Q${near} ${far} 0 0`, [middle, corners])

  if (random() > 0.5) {
    add(`M50 0A${between(20, 32)} 22 0 0 0 50 ${between(26, 34)}Z`, [middle])
    add(`M0 50A22 ${between(20, 32)} 0 0 1 ${between(26, 34)} 50Z`, [middle])
  } else {
    add(`M50 6L${between(28, 38)} 28 50 40Z`, [middle])
    add(`M6 50L28 ${between(28, 38)} 40 50Z`, [middle])
  }

  add(circle(0, 0, between(8, 20)), [middle, petals], ONCE)
  add(circle(between(22, 30), between(22, 30), between(3, 7)), [petals])
  return shapes
}

export default function Tile({ seat }) {
  const { base, shapes } = COLOURS[seat.level]
  return (
    <svg className="tile" viewBox="-50 -50 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect x="-50" y="-50" width="100" height="100" fill={base} />
      {draw(seat.code, shapes).map(({ d, fill, copies }, i) => (
        <g key={i} fill={fill}>
          {copies.map((scale) => <path key={scale} d={d} transform={`scale(${scale})`} />)}
        </g>
      ))}
    </svg>
  )
}
