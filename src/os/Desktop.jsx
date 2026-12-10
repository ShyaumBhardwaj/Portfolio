import React, { useEffect, useState } from 'react'
import { useOS } from '../App.jsx'
import { APPS, DOCK, WALLPAPERS } from './registry.js'
import { AppIcon, Glyph } from './icons.jsx'
import { profile, projects, now as nowItems } from '../data/content.js'
import { useNow } from '../lib/hooks.js'

const ICONS = [
  { label: 'Projects', icon: 'projects', run: (os) => os.open('projects') },
  ...projects.map((p) => ({ label: p.name, file: true, color: p.color, run: (os) => os.open('projects', { project: p.id }) })),
  { label: 'README.md', doc: true, run: (os) => os.open('about') },
  { label: 'Experience', icon: 'experience', run: (os) => os.open('experience') },
]

export default function Desktop() {
  const os = useOS()
  const [ctx, setCtx] = useState(null)
  const [sel, setSel] = useState(null)

  useEffect(() => {
    if (!ctx) return
    const off = () => setCtx(null)
    window.addEventListener('pointerdown', off)
    return () => window.removeEventListener('pointerdown', off)
  }, [ctx])

  if (os.mobile) return <MobileHome />

  const nextWallpaper = () => os.setPrefs((p) => ({ ...p, wallpaper: (p.wallpaper + 1) % WALLPAPERS.length }))

  return (
    <div className="desktop" onPointerDown={(e) => { if (e.target === e.currentTarget) setSel(null) }}
      onContextMenu={(e) => { e.preventDefault(); setCtx({ x: Math.min(e.clientX, window.innerWidth - 230), y: Math.min(e.clientY, window.innerHeight - 220) }) }}>
      <Widgets />
      <div className="desktop-icons">
        {ICONS.map((it) => (
          <button key={it.label} className={`desk-icon ${sel === it.label ? 'selected' : ''}`}
            onClick={() => setSel(it.label)} onDoubleClick={() => it.run(os)}
            onKeyDown={(e) => e.key === 'Enter' && it.run(os)} title="Double-click to open">
            <span className="desk-art">
              {it.icon && AppIcon[it.icon]({ size: 54 })}
              {it.file && <FileIcon color={it.color} />}
              {it.doc && <FileIcon color={['#e5e7eb', '#9ca3af']} text="MD" />}
            </span>
            <span className="desk-label">{it.label}</span>
          </button>
        ))}
      </div>
      {ctx && (
        <div className="dropdown context" style={{ left: ctx.x, top: ctx.y }} onPointerDown={(e) => e.stopPropagation()} role="menu">
          {[
            ['Open Projects', () => os.open('projects')],
            ['New Terminal', () => os.open('terminal')],
            '-',
            ['Next Wallpaper', nextWallpaper],
            ['Change Wallpaper…', () => os.open('settings', { pane: 'wallpaper' })],
            ['Toggle Dark Mode', () => os.setPrefs((p) => ({ ...p, appearance: p.appearance === 'dark' ? 'light' : 'dark' }))],
            '-',
            ['Search…   ⌘K', () => os.setOverlay('spotlight')],
            ['About ShyaumOS', () => os.open('aboutos')],
          ].map((it, i) => it === '-'
            ? <div key={i} className="sep" />
            : <button key={i} role="menuitem" onClick={() => { setCtx(null); it[1]() }}>{it[0]}</button>)}
        </div>
      )}
    </div>
  )
}

function FileIcon({ color, text }) {
  const [a, b] = color
  const id = `f${a.slice(1)}`
  return (
    <svg width="46" height="56" viewBox="0 0 46 56" aria-hidden="true">
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
      <path d="M4 2h26l12 12v38a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#f8fafc" />
      <path d="M30 2v10a2 2 0 0 0 2 2h10" fill="#cbd5e1" />
      <rect x="9" y="24" width="28" height="20" rx="4" fill={`url(#${id})`} />
      {text && <text x="23" y="38" textAnchor="middle" fontSize="10" fontWeight="700" fill="#374151" fontFamily="system-ui">{text}</text>}
    </svg>
  )
}

function Widgets() {
  const os = useOS()
  const now = useNow(1000)
  return (
    <aside className="widgets" aria-label="Widgets">
      <div className="widget clock-widget">
        <div className="w-day">{now.toLocaleDateString([], { weekday: 'long' })}</div>
        <div className="w-time">{now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</div>
        <div className="w-date">{now.toLocaleDateString([], { month: 'long', day: 'numeric', year: 'numeric' })}</div>
      </div>
      <button className="widget status-widget" onClick={() => os.open('about')}>
        <div className="w-kicker"><span className="pulse" /> Open to work</div>
        <div className="w-name">{profile.name}</div>
        <div className="w-sub">{profile.role} · {profile.location}</div>
        <div className="w-sub dim">Graduating April 2027</div>
      </button>
      <button className="widget now-widget" onClick={() => os.open('notes')}>
        <div className="w-kicker">Currently</div>
        {nowItems.slice(0, 2).map((n) => (
          <div key={n.title} className="now-row"><b>{n.title}</b><span>{n.text}</span></div>
        ))}
      </button>
    </aside>
  )
}

function MobileHome() {
  const os = useOS()
  const now = useNow(15000)
  const apps = DOCK.filter((id) => id !== '|')
  return (
    <div className="mobile-home">
      <div className="m-hero">
        <div className="m-time">{now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</div>
        <div className="m-date">{now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}</div>
      </div>
      <button className="widget status-widget m-card" onClick={() => os.open('about')}>
        <div className="w-kicker"><span className="pulse" /> Open to work</div>
        <div className="w-name">{profile.name}</div>
        <div className="w-sub">{profile.role}</div>
      </button>
      <div className="m-grid">
        {apps.map((id) => (
          <button key={id} className="m-app" onClick={() => os.open(id)}>
            {AppIcon[APPS[id].icon]({ size: 60 })}
            <span>{APPS[id].title}</span>
          </button>
        ))}
      </div>
      <button className="m-search" onClick={() => os.setOverlay('spotlight')}><Glyph.search /> Search</button>
    </div>
  )
}
