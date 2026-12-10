import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { APPS, ACCENTS, WALLPAPERS, DEFAULT_PREFS } from './os/registry.js'
import { usePersistent, useViewport, sessionFlag, setSessionFlag } from './lib/hooks.js'
import Boot from './os/Boot.jsx'
import MenuBar from './os/MenuBar.jsx'
import Dock from './os/Dock.jsx'
import Window from './os/Window.jsx'
import Desktop from './os/Desktop.jsx'
import Spotlight from './os/Spotlight.jsx'
import ControlCenter from './os/ControlCenter.jsx'
import Notifications from './os/Notifications.jsx'
import Projects from './apps/Projects.jsx'
import About from './apps/About.jsx'
import Experience from './apps/Experience.jsx'
import Terminal from './apps/Terminal.jsx'
import Notes from './apps/Notes.jsx'
import Contact from './apps/Contact.jsx'
import Settings from './apps/Settings.jsx'
import AboutOS from './apps/AboutOS.jsx'

const COMPONENTS = { projects: Projects, about: About, experience: Experience, terminal: Terminal, notes: Notes, contact: Contact, settings: Settings, aboutos: AboutOS }

export const OS = createContext(null)
export const useOS = () => useContext(OS)

const MENU_H = 28
const DOCK_SPACE = 92
const MOBILE = 760

export default function App() {
  const [prefs, setPrefs] = usePersistent('shyaumos.prefs', DEFAULT_PREFS)
  const vp = useViewport()
  const mobile = vp.w < MOBILE
  const [booted, setBooted] = useState(() => sessionFlag('shyaumos.booted'))
  const [wins, setWins] = useState({})
  const top = useRef(10)
  const [overlay, setOverlay] = useState(null) // 'spotlight' | 'control' | null
  const [notes, setNotes] = useState([])
  const [bouncing, setBouncing] = useState(null)
  const timers = useRef([])

  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.current.push(t) }
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  // Theme variables on <html>
  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = prefs.appearance
    root.dataset.motion = prefs.reduceMotion ? 'reduce' : 'full'
    root.style.setProperty('--accent', ACCENTS[prefs.accent]?.value || ACCENTS[0].value)
  }, [prefs.appearance, prefs.accent, prefs.reduceMotion])

  const notify = useCallback((n) => {
    const id = Math.random().toString(36).slice(2)
    setNotes((ns) => [...ns.slice(-2), { id, ...n }])
    later(() => setNotes((ns) => ns.filter((x) => x.id !== id)), n.ttl || 6500)
  }, [])

  const placeFor = useCallback((id, count) => {
    const [dw, dh] = APPS[id].size
    const availW = vp.w - 40
    const availH = vp.h - MENU_H - DOCK_SPACE - 20
    const w = Math.min(dw, availW)
    const h = Math.min(dh, availH)
    const x = Math.max(20, Math.round((vp.w - w) / 2) + (count % 5) * 28 - 56)
    const y = Math.max(MENU_H + 12, Math.round(MENU_H + (availH - h) / 2) + (count % 5) * 24 - 24)
    return { x, y, w, h }
  }, [vp.w, vp.h])

  const open = useCallback((id, params) => {
    const app = APPS[id]
    if (!app) return
    if (app.external) { window.open(app.external, '_blank', 'noopener'); return }
    setWins((ws) => {
      const z = ++top.current
      if (ws[id]) {
        const cur = ws[id]
        const restoring = cur.min
        return { ...ws, [id]: { ...cur, z, min: false, anim: restoring ? 'restoring' : cur.anim, params: params ? { ...params, nonce: Math.random() } : cur.params } }
      }
      setBouncing(id)
      later(() => setBouncing(null), 700)
      return { ...ws, [id]: { ...placeFor(id, Object.keys(ws).length), z, min: false, max: false, anim: 'opening', params: params ? { ...params, nonce: Math.random() } : undefined } }
    })
    later(() => setWins((ws) => (ws[id] && (ws[id].anim === 'opening' || ws[id].anim === 'restoring') ? { ...ws, [id]: { ...ws[id], anim: null } } : ws)), 340)
  }, [placeFor])

  const close = useCallback((id) => {
    setWins((ws) => (ws[id] ? { ...ws, [id]: { ...ws[id], anim: 'closing' } } : ws))
    later(() => setWins((ws) => { const { [id]: _, ...rest } = ws; return rest }), 170)
  }, [])

  const minimize = useCallback((id) => {
    const icon = document.querySelector(`[data-dock="${id}"]`)
    setWins((ws) => {
      const w = ws[id]
      if (!w) return ws
      let tx = 0, ty = vp.h
      if (icon) {
        const r = icon.getBoundingClientRect()
        tx = r.left + r.width / 2 - (w.x + w.w / 2)
        ty = r.top + r.height / 2 - (w.y + w.h / 2)
      }
      return { ...ws, [id]: { ...w, anim: 'minimizing', tx, ty } }
    })
    later(() => setWins((ws) => (ws[id] ? { ...ws, [id]: { ...ws[id], min: true, anim: null } } : ws)), 330)
  }, [vp.h])

  const zoom = useCallback((id) => setWins((ws) => (ws[id] ? { ...ws, [id]: { ...ws[id], max: !ws[id].max, z: ++top.current } } : ws)), [])
  const focus = useCallback((id) => setWins((ws) => (ws[id] && ws[id].z !== top.current ? { ...ws, [id]: { ...ws[id], z: ++top.current } } : ws)), [])
  const setRect = useCallback((id, rect) => setWins((ws) => (ws[id] ? { ...ws, [id]: { ...ws[id], ...rect } } : ws)), [])

  const focused = useMemo(() => {
    let best = null
    for (const [id, w] of Object.entries(wins)) if (!w.min && w.anim !== 'closing' && (!best || w.z > wins[best].z)) best = id
    return best
  }, [wins])

  // First visit: boot, then greet.
  const greeted = useRef(false)
  useEffect(() => {
    if (!booted || greeted.current) return
    greeted.current = true
    if (!mobile) open('about')
    later(() => notify({ app: 'about', title: `Welcome to ShyaumOS`, body: mobile ? 'Tap an app to explore.' : 'Press ⌘K or / to search anything. Right-click the desktop for more.', ttl: 8000 }), 900)
  }, [booted, mobile, open, notify])

  // Global shortcuts
  useEffect(() => {
    const onKey = (e) => {
      const typing = /input|textarea/i.test(e.target.tagName)
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOverlay((o) => (o === 'spotlight' ? null : 'spotlight')) }
      else if (e.key === '/' && !typing) { e.preventDefault(); setOverlay('spotlight') }
      else if (e.key === 'Escape') setOverlay(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const restart = () => {
    try { sessionStorage.removeItem('shyaumos.booted') } catch { /* ignore */ }
    setWins({}); setOverlay(null); greeted.current = false; setBooted(false)
  }

  const ctx = { prefs, setPrefs, open, close, minimize, zoom, focus, notify, wins, focused, mobile, restart, setOverlay, overlay }

  if (!booted) return <Boot onDone={() => { setSessionFlag('shyaumos.booted'); setBooted(true) }} />

  const wallpaper = WALLPAPERS[prefs.wallpaper] || WALLPAPERS[0]

  return (
    <OS.Provider value={ctx}>
      <div className="os" style={{ '--dock-size': `${prefs.dockSize}px` }}>
        <div className="wallpaper" style={{ background: wallpaper.css }} />
        <div className="wallpaper-grain" />
        <MenuBar />
        <Desktop />
        <main className="windows" aria-label="Open windows">
          {Object.entries(wins).map(([id, w]) => {
            const C = COMPONENTS[id]
            return (
              <Window key={id} id={id} w={w} focused={focused === id} mobile={mobile} vp={vp}
                onRect={(r) => setRect(id, r)} menuH={MENU_H} dockSpace={DOCK_SPACE}>
                <C params={w.params} windowId={id} />
              </Window>
            )
          })}
        </main>
        <Dock bouncing={bouncing} />
        {overlay === 'spotlight' && <Spotlight onClose={() => setOverlay(null)} />}
        {overlay === 'control' && <ControlCenter onClose={() => setOverlay(null)} />}
        {overlay !== 'control' && <Notifications items={notes} dismiss={(id) => setNotes((ns) => ns.filter((n) => n.id !== id))} />}
      </div>
    </OS.Provider>
  )
}
