import React, { useEffect, useRef, useState } from 'react'
import { useOS } from '../App.jsx'
import { APPS } from './registry.js'
import { Glyph, Logo } from './icons.jsx'
import { useNow } from '../lib/hooks.js'

export default function MenuBar() {
  const os = useOS()
  const now = useNow(15000)
  const [menu, setMenu] = useState(null)
  const ref = useRef(null)

  useEffect(() => {
    if (!menu) return
    const off = (e) => { if (!ref.current?.contains(e.target)) setMenu(null) }
    window.addEventListener('pointerdown', off)
    return () => window.removeEventListener('pointerdown', off)
  }, [menu])

  const appName = os.focused ? APPS[os.focused].title : 'Finder'
  const run = (fn) => () => { setMenu(null); fn() }

  const menus = {
    logo: [
      ['About ShyaumOS', () => os.open('aboutos')],
      '-',
      ['System Settings…', () => os.open('settings')],
      ['Spotlight Search   ⌘K', () => os.setOverlay('spotlight')],
      '-',
      ['Restart…', () => os.restart()],
    ],
    Go: [
      ['Projects', () => os.open('projects')],
      ['About Me', () => os.open('about')],
      ['Experience', () => os.open('experience')],
      ['Notes', () => os.open('notes')],
      ['Terminal', () => os.open('terminal')],
      '-',
      ['GitHub ↗', () => os.open('github')],
      ['LinkedIn ↗', () => os.open('linkedin')],
    ],
    Window: [
      ['Minimize', () => os.focused && os.minimize(os.focused), !os.focused],
      ['Zoom', () => os.focused && os.zoom(os.focused), !os.focused],
      ['Close Window', () => os.focused && os.close(os.focused), !os.focused],
      '-',
      ...Object.keys(os.wins).map((id) => [`${os.focused === id ? '✓ ' : '   '}${APPS[id].title}`, () => os.open(id)]),
    ],
    Help: [
      ['Search Everything   ⌘K', () => os.setOverlay('spotlight')],
      ['Terminal Commands', () => os.open('terminal', { cmd: 'help' })],
      ['Contact Shyaum', () => os.open('contact')],
    ],
  }

  if (os.mobile) {
    return (
      <div className="menubar mobile">
        <span>{now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</span>
        <span className="menubar-right"><Glyph.wifi /><Glyph.battery /></span>
      </div>
    )
  }

  return (
    <nav className="menubar" ref={ref} aria-label="Menu bar">
      <div className="menubar-left">
        <MenuButton id="logo" label={<Logo size={15} />} aria="ShyaumOS menu" menu={menu} setMenu={setMenu} items={menus.logo} run={run} />
        <span className="app-name">{appName}</span>
        {['Go', 'Window', 'Help'].map((m) => (
          <MenuButton key={m} id={m} label={m} menu={menu} setMenu={setMenu} items={menus[m]} run={run} />
        ))}
      </div>
      <div className="menubar-right">
        <button className="mb-icon" onClick={() => os.setOverlay(os.overlay === 'spotlight' ? null : 'spotlight')} aria-label="Spotlight search"><Glyph.search /></button>
        <button className="mb-icon" onClick={() => os.setOverlay(os.overlay === 'control' ? null : 'control')} aria-label="Control Center"><Glyph.control /></button>
        <span className="mb-icon" aria-hidden="true"><Glyph.wifi /></span>
        <span className="mb-icon battery" aria-hidden="true">100% <Glyph.battery /></span>
        <span className="clock">
          {now.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })}
          &nbsp;&nbsp;{now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
        </span>
      </div>
    </nav>
  )
}

function MenuButton({ id, label, aria, menu, setMenu, items, run }) {
  const isOpen = menu === id
  return (
    <div className="mb-menu">
      <button className={`mb-item ${isOpen ? 'active' : ''} ${id === 'logo' ? 'logo' : ''}`} aria-label={aria} aria-expanded={isOpen}
        onClick={() => setMenu(isOpen ? null : id)} onMouseEnter={() => menu && setMenu(id)}>{label}</button>
      {isOpen && (
        <div className="dropdown" role="menu">
          {items.map((it, i) => it === '-'
            ? <div key={i} className="sep" />
            : <button key={i} role="menuitem" disabled={it[2]} onClick={run(it[1])}>{it[0]}</button>)}
        </div>
      )}
    </div>
  )
}
