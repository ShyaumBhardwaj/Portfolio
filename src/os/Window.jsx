import React, { useRef } from 'react'
import { useOS } from '../App.jsx'
import { APPS } from './registry.js'
import { Glyph } from './icons.jsx'

const EDGES = ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw']

export default function Window({ id, w, focused, mobile, vp, onRect, menuH, dockSpace, children }) {
  const { close, minimize, zoom, focus } = useOS()
  const app = APPS[id]
  const drag = useRef(null)

  const [minW, minH] = app.min

  function startMove(e) {
    if (mobile || e.button !== 0 || e.target.closest('button, input, a')) return
    focus(id)
    let { x, y, w: ww, h } = w
    if (w.max) {
      // Pull a zoomed window off the top, keeping the cursor at the same spot on the title bar.
      const ratio = e.clientX / vp.w
      x = Math.round(e.clientX - ww * ratio)
      y = menuH
      onRect({ max: false, x, y })
    }
    drag.current = { mode: 'move', sx: e.clientX, sy: e.clientY, x, y, w: ww, h }
    track()
  }

  function startResize(edge, e) {
    if (mobile || app.fixed) return
    e.stopPropagation()
    focus(id)
    drag.current = { mode: edge, sx: e.clientX, sy: e.clientY, x: w.x, y: w.y, w: w.w, h: w.h }
    track()
  }

  function track() {
    document.body.classList.add('dragging')
    const move = (e) => {
      const d = drag.current
      if (!d) return
      const dx = e.clientX - d.sx
      const dy = e.clientY - d.sy
      if (d.mode === 'move') {
        const x = Math.min(vp.w - 80, Math.max(80 - d.w, d.x + dx))
        const y = Math.min(vp.h - 60, Math.max(menuH, d.y + dy))
        onRect({ x, y })
        return
      }
      let { x, y, w: ww, h } = d
      if (d.mode.includes('e')) ww = Math.max(minW, d.w + dx)
      if (d.mode.includes('s')) h = Math.max(minH, d.h + dy)
      if (d.mode.includes('w')) { ww = Math.max(minW, d.w - dx); x = d.x + (d.w - ww) }
      if (d.mode.includes('n')) { h = Math.max(minH, d.h - dy); y = Math.max(menuH, d.y + (d.h - h)) ; if (y === menuH) h = d.y + d.h - menuH }
      onRect({ x, y, w: ww, h })
    }
    const up = () => {
      drag.current = null
      document.body.classList.remove('dragging')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }

  const style = mobile
    ? { zIndex: w.z }
    : w.max
      ? { left: 0, top: menuH, width: vp.w, height: vp.h - menuH - dockSpace + 6, zIndex: w.z }
      : { left: w.x, top: w.y, width: w.w, height: w.h, zIndex: w.z }
  if (w.anim === 'minimizing' || w.anim === 'restoring') {
    style['--tx'] = `${w.tx || 0}px`
    style['--ty'] = `${w.ty || 0}px`
  }

  const cls = ['window', focused ? 'focused' : 'blurred', w.max && !mobile ? 'max' : '', mobile ? 'mobile' : '', w.anim || '', w.min ? 'hidden' : '']
    .filter(Boolean).join(' ')

  return (
    <section className={cls} style={style} onPointerDown={() => focus(id)} aria-label={app.title} role="dialog">
      <header className="titlebar" onPointerDown={startMove} onDoubleClick={(e) => !e.target.closest('button') && !app.fixed && zoom(id)}>
        {mobile ? (
          <button className="mobile-back" onClick={() => close(id)} aria-label="Back to home"><Glyph.back /> Home</button>
        ) : (
          <div className="traffic" role="group" aria-label="Window controls">
            <button className="tl close" onClick={() => close(id)} aria-label={`Close ${app.title}`}><span>×</span></button>
            <button className="tl min" onClick={() => minimize(id)} aria-label={`Minimize ${app.title}`}><span>−</span></button>
            <button className="tl zoom" disabled={app.fixed} onClick={() => zoom(id)} aria-label={`Zoom ${app.title}`}><span>+</span></button>
          </div>
        )}
        <div className="title">{app.title}</div>
        <div className="titlebar-spacer" />
      </header>
      <div className="window-body">{children}</div>
      {!mobile && !w.max && !app.fixed && EDGES.map((edge) => (
        <div key={edge} className={`rz rz-${edge}`} onPointerDown={(e) => startResize(edge, e)} />
      ))}
    </section>
  )
}
