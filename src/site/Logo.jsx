import { SITE_NAME } from './config.js'

// The tile and the name. The same tile is in favicon.svg and the images in public/,
// so change them together.
const PETAL = 'M0 0V-18A18 18 0 0 1 18-36H36V-18A18 18 0 0 1 18 0Z'
const CORNERS = [[-50, -50], [50, -50], [-50, 50], [50, 50]]

export default function Logo() {
  return (
    <>
      <svg viewBox="-50 -50 100 100" aria-hidden="true">
        <rect x="-50" y="-50" width="100" height="100" fill="var(--gold)" />
        <g fill="var(--paper)">
          {CORNERS.map(([x, y]) => <circle key={`${x} ${y}`} cx={x} cy={y} r="34" />)}
        </g>
        <path d={PETAL} fill="var(--leaf-dark)" />
        <path d={PETAL} fill="var(--leaf-dark)" transform="scale(-1 -1)" />
        <path d={PETAL} fill="var(--violet-dark)" transform="scale(-1 1)" />
        <path d={PETAL} fill="var(--violet-dark)" transform="scale(1 -1)" />
        <circle r="12" fill="var(--paper)" />
      </svg>
      {SITE_NAME}
    </>
  )
}
