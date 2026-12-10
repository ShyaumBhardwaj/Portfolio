import React from 'react'

// App icons: rounded-square tiles with a gradient and a simple white glyph.
function Tile({ from, to, children, size = 56, dark }) {
  const id = `g${from.slice(1)}${to.slice(1)}`
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
        <linearGradient id="shine" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".28" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="14" fill={`url(#${id})`} />
      <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#shine)" />
      {!dark && <rect x="2.5" y="2.5" width="59" height="59" rx="13.5" fill="none" stroke="#fff" strokeOpacity=".18" />}
      {children}
    </svg>
  )
}

const W = { fill: 'none', stroke: '#fff', strokeWidth: 3.4, strokeLinecap: 'round', strokeLinejoin: 'round' }

export const AppIcon = {
  projects: (p) => (
    <Tile from="#5ac8fa" to="#1e6fd9" {...p}>
      <path d="M14 22a3 3 0 0 1 3-3h10l4 4h16a3 3 0 0 1 3 3v17a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3z" fill="#fff" fillOpacity=".95" />
      <path d="M14 28h36" stroke="#1e6fd9" strokeOpacity=".35" strokeWidth="2" />
    </Tile>
  ),
  about: (p) => (
    <Tile from="#ff9f6b" to="#ff3d77" {...p}>
      <circle cx="32" cy="25" r="8" fill="#fff" />
      <path d="M17 48c2-9 8-13 15-13s13 4 15 13" fill="#fff" />
    </Tile>
  ),
  experience: (p) => (
    <Tile from="#34d3b4" to="#0f8a7a" {...p}>
      <rect x="14" y="23" width="36" height="24" rx="4" fill="#fff" />
      <path d="M26 23v-4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4" {...W} />
      <path d="M14 33h36" stroke="#0f8a7a" strokeOpacity=".5" strokeWidth="2.5" />
    </Tile>
  ),
  terminal: (p) => (
    <Tile from="#3a3a3c" to="#111113" dark {...p}>
      <path d="M18 24l9 8-9 8" {...W} stroke="#7CFC8A" />
      <path d="M31 41h14" {...W} stroke="#e5e5e5" />
    </Tile>
  ),
  notes: (p) => (
    <Tile from="#fff4b8" to="#ffd23f" {...p}>
      <rect x="2" y="2" width="60" height="14" rx="12" fill="#f5b700" fillOpacity=".55" />
      {[28, 36, 44].map((y) => (
        <path key={y} d={`M15 ${y}h34`} stroke="#b08900" strokeOpacity=".55" strokeWidth="2.4" strokeLinecap="round" />
      ))}
    </Tile>
  ),
  contact: (p) => (
    <Tile from="#5fb4ff" to="#1a5dea" {...p}>
      <rect x="13" y="20" width="38" height="26" rx="4" fill="#fff" />
      <path d="M14 22l18 13 18-13" fill="none" stroke="#1a5dea" strokeOpacity=".7" strokeWidth="2.6" strokeLinejoin="round" />
    </Tile>
  ),
  settings: (p) => (
    <Tile from="#a1a1aa" to="#52525b" {...p}>
      <g transform="translate(32 32)">
        {Array.from({ length: 8 }).map((_, i) => (
          <rect key={i} x="-3.5" y="-19" width="7" height="9" rx="2" fill="#fff" transform={`rotate(${i * 45})`} />
        ))}
        <circle r="12.5" fill="#fff" />
        <circle r="5.5" fill="#6b6b73" />
      </g>
    </Tile>
  ),
  github: (p) => (
    <Tile from="#2b3137" to="#0d1117" dark {...p}>
      <path d="M24 22l-9 10 9 10M40 22l9 10-9 10M35 18l-6 28" {...W} />
    </Tile>
  ),
  linkedin: (p) => (
    <Tile from="#2a8fd6" to="#0a5ca8" {...p}>
      <rect x="17" y="27" width="6" height="19" rx="1.5" fill="#fff" />
      <circle cx="20" cy="20" r="3.6" fill="#fff" />
      <path d="M28 46V27h6v3c1.5-2.3 3.6-3.5 6.4-3.5 4.4 0 7.1 2.8 7.1 8.4V46h-6V36c0-2.8-1.1-4.3-3.4-4.3S34 33.4 34 36.2V46z" fill="#fff" />
    </Tile>
  ),
  about_os: (p) => (
    <Tile from="#1f2937" to="#020617" dark {...p}>
      <Logo x={14} y={14} size={36} />
    </Tile>
  ),
}

export function Logo({ size = 16, x, y, color = '#fff' }) {
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M16.5 6.2c-1.1-1-2.6-1.6-4.3-1.6-2.9 0-4.7 1.6-4.7 3.7 0 2.4 2 3.2 4.6 3.9 2.9.8 5.4 1.8 5.4 5 0 2.6-2.3 4.4-5.6 4.4-2.2 0-4.1-.8-5.4-2.1" fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="19.2" cy="4.6" r="1.8" fill="#7CFC8A" />
    </svg>
  )
}

const G = { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }

export const Glyph = {
  search: () => <svg {...G}><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>,
  wifi: () => <svg {...G}><path d="M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0" /><circle cx="12" cy="19.5" r="1" fill="currentColor" /></svg>,
  battery: () => <svg {...G} width={24}><rect x="2" y="7" width="17" height="10" rx="2.5" /><rect x="4" y="9" width="12" height="6" rx="1" fill="currentColor" stroke="none" /><path d="M21.5 10.5v3" /></svg>,
  control: () => <svg {...G}><rect x="3" y="4" width="18" height="6" rx="3" /><circle cx="17.5" cy="7" r="1.6" fill="currentColor" /><rect x="3" y="14" width="18" height="6" rx="3" /><circle cx="6.5" cy="17" r="1.6" fill="currentColor" /></svg>,
  moon: () => <svg {...G}><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" /></svg>,
  sun: () => <svg {...G}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>,
  external: () => <svg {...G}><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></svg>,
  back: () => <svg {...G}><path d="M15 18l-6-6 6-6" /></svg>,
  grid: () => <svg {...G}><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></svg>,
  list: () => <svg {...G}><path d="M9 6h11M9 12h11M9 18h11" /><circle cx="4.5" cy="6" r="1" fill="currentColor" /><circle cx="4.5" cy="12" r="1" fill="currentColor" /><circle cx="4.5" cy="18" r="1" fill="currentColor" /></svg>,
  star: () => <svg {...G}><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" /></svg>,
  folder: () => <svg {...G}><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>,
  flask: () => <svg {...G}><path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3" /></svg>,
  bolt: () => <svg {...G}><path d="M13 2L4 14h7l-1 8 9-12h-7z" /></svg>,
  copy: () => <svg {...G}><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V5a1 1 0 0 1 1-1h10" /></svg>,
  check: () => <svg {...G}><path d="M5 12l5 5 9-10" /></svg>,
  close: () => <svg {...G}><path d="M6 6l12 12M18 6L6 18" /></svg>,
  award: () => <svg {...G}><circle cx="12" cy="9" r="6" /><path d="M8.5 14L7 22l5-3 5 3-1.5-8" /></svg>,
  cap: () => <svg {...G}><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c3 2 9 2 12 0v-5" /></svg>,
  pin: () => <svg {...G}><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>,
}

// Glyphs for project tiles in the Projects app.
export function ProjectArt({ glyph, color }) {
  const [a, b] = color
  const id = `pa${glyph}`
  return (
    <svg viewBox="0 0 120 80" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
      </defs>
      <rect width="120" height="80" fill={`url(#${id})`} />
      <g fill="none" stroke="#fff" strokeOpacity=".9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {glyph === 'cards' && (<>
          <rect x="38" y="22" width="34" height="24" rx="4" transform="rotate(-8 55 34)" strokeOpacity=".45" />
          <rect x="44" y="28" width="34" height="24" rx="4" fill="#ffffff22" />
          <path d="M51 40l4 4 8-9" />
        </>)}
        {glyph === 'chart' && (<>
          <path d="M34 54h52" strokeOpacity=".5" />
          <path d="M36 48l12-12 10 8 12-16 14 6" />
          <circle cx="70" cy="28" r="4" fill="#fff" />
        </>)}
        {glyph === 'eye' && (<>
          <path d="M30 40s11-16 30-16 30 16 30 16-11 16-30 16-30-16-30-16z" />
          <circle cx="60" cy="40" r="7" fill="#fff" />
        </>)}
      </g>
    </svg>
  )
}
