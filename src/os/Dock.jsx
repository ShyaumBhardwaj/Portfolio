import React, { useRef, useState } from 'react'
import { useOS } from '../App.jsx'
import { APPS, DOCK } from './registry.js'
import { AppIcon } from './icons.jsx'

export default function Dock({ bouncing }) {
  const os = useOS()
  const { dockSize, magnify } = os.prefs
  const [mx, setMx] = useState(null)
  const centers = useRef([])
  const ref = useRef(null)

  function enter() {
    // Measure resting icon centers once, so magnification doesn't feed back on itself.
    centers.current = [...ref.current.querySelectorAll('.dock-item')].map((el) => {
      const r = el.getBoundingClientRect()
      return r.left + r.width / 2
    })
  }

  const scaleFor = (i) => {
    if (!magnify || mx == null || os.mobile || os.prefs.reduceMotion) return 1
    const d = Math.abs(mx - (centers.current[i] ?? -999))
    return 1 + 0.55 * Math.max(0, 1 - d / (dockSize * 2.2))
  }

  if (os.mobile) return null
  let idx = -1
  return (
    <nav className="dock-wrap" aria-label="Dock">
      <div className="dock" ref={ref} onMouseEnter={enter} onMouseMove={(e) => setMx(e.clientX)} onMouseLeave={() => setMx(null)}>
        {DOCK.map((id, k) => {
          if (id === '|') return <div key={`sep${k}`} className="dock-sep" />
          idx += 1
          const i = idx
          const app = APPS[id]
          const s = scaleFor(i)
          const size = dockSize * s
          const Icon = AppIcon[app.icon]
          const running = !!os.wins[id]
          return (
            <button key={id} data-dock={id} className={`dock-item ${bouncing === id ? 'bounce' : ''}`}
              style={{ width: size, height: size }} onClick={() => (running && os.focused === id && !os.mobile ? os.minimize(id) : os.open(id))}
              aria-label={app.external ? `${app.title} (opens in a new tab)` : app.title}>
              <span className="dock-label">{app.title}</span>
              <Icon size={size} />
              {running && <span className="dock-dot" />}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
