import React from 'react'
import { useOS } from '../App.jsx'
import { ACCENTS, WALLPAPERS } from './registry.js'
import { Glyph } from './icons.jsx'

export default function ControlCenter({ onClose }) {
  const os = useOS()
  const { prefs, setPrefs } = os
  const set = (k, v) => setPrefs((p) => ({ ...p, [k]: v }))
  return (
    <div className="scrim clear" onPointerDown={onClose}>
      <div className="control-center" onPointerDown={(e) => e.stopPropagation()} role="dialog" aria-label="Control Center">
        <div className="cc-grid">
          <Toggle on={prefs.appearance === 'dark'} onClick={() => set('appearance', prefs.appearance === 'dark' ? 'light' : 'dark')}
            icon={prefs.appearance === 'dark' ? <Glyph.moon /> : <Glyph.sun />} title="Dark Mode" sub={prefs.appearance === 'dark' ? 'On' : 'Off'} />
          <Toggle on={prefs.magnify} onClick={() => set('magnify', !prefs.magnify)} icon={<Glyph.grid />} title="Magnification" sub="Dock" />
          <Toggle on={prefs.reduceMotion} onClick={() => set('reduceMotion', !prefs.reduceMotion)} icon={<Glyph.bolt />} title="Reduce Motion" sub={prefs.reduceMotion ? 'On' : 'Off'} />
          <Toggle on={false} onClick={() => { onClose(); os.open('settings') }} icon={<Glyph.star />} title="Settings" sub="More options" />
        </div>
        <div className="cc-block">
          <div className="cc-label">Accent</div>
          <div className="swatches">
            {ACCENTS.map((a, i) => (
              <button key={a.name} className={`swatch ${prefs.accent === i ? 'on' : ''}`} style={{ background: a.value }}
                onClick={() => set('accent', i)} aria-label={`${a.name} accent`} />
            ))}
          </div>
        </div>
        <div className="cc-block">
          <div className="cc-label">Wallpaper</div>
          <div className="wall-thumbs">
            {WALLPAPERS.map((w, i) => (
              <button key={w.name} className={`wall-thumb ${prefs.wallpaper === i ? 'on' : ''}`} style={{ background: w.css }}
                onClick={() => set('wallpaper', i)} aria-label={`${w.name} wallpaper`} />
            ))}
          </div>
        </div>
        <div className="cc-block">
          <div className="cc-label">Dock size</div>
          <input type="range" min="40" max="68" value={prefs.dockSize} onChange={(e) => set('dockSize', +e.target.value)} aria-label="Dock size" />
        </div>
      </div>
    </div>
  )
}

function Toggle({ on, onClick, icon, title, sub }) {
  return (
    <button className={`cc-toggle ${on ? 'on' : ''}`} onClick={onClick} aria-pressed={on}>
      <span className="cc-ic">{icon}</span>
      <span><b>{title}</b><small>{sub}</small></span>
    </button>
  )
}
