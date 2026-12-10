import React, { useEffect, useState } from 'react'
import { useOS } from '../App.jsx'
import { ACCENTS, WALLPAPERS, DEFAULT_PREFS } from '../os/registry.js'
import { Glyph, Logo } from '../os/icons.jsx'
import { profile } from '../data/content.js'

const PANES = [
  { id: 'appearance', label: 'Appearance', icon: <Glyph.sun /> },
  { id: 'wallpaper', label: 'Wallpaper', icon: <Glyph.grid /> },
  { id: 'dock', label: 'Desktop & Dock', icon: <Glyph.folder /> },
  { id: 'about', label: 'About', icon: <Glyph.star /> },
]

export default function Settings({ params }) {
  const { prefs, setPrefs, notify } = useOS()
  const [pane, setPane] = useState(params?.pane || 'appearance')
  useEffect(() => { if (params?.pane) setPane(params.pane) }, [params?.nonce, params?.pane])
  const set = (k, v) => setPrefs((p) => ({ ...p, [k]: v }))

  return (
    <div className="split settings">
      <aside className="sidebar">
        <div className="me-card"><div className="avatar sm">SB</div><div><b>{profile.name}</b><small>ShyaumOS account</small></div></div>
        {PANES.map((p) => (
          <button key={p.id} className={`sb-item ${pane === p.id ? 'on' : ''}`} onClick={() => setPane(p.id)}>
            <span className="set-ic">{p.icon}</span><span>{p.label}</span>
          </button>
        ))}
      </aside>
      <div className="scroll pane">
        {pane === 'appearance' && (
          <>
            <h2 className="pane-title">Appearance</h2>
            <div className="group">
              <div className="row"><span>Appearance</span>
                <div className="appearance-pick">
                  {['light', 'dark'].map((m) => (
                    <button key={m} className={`ap ${prefs.appearance === m ? 'on' : ''}`} onClick={() => set('appearance', m)}>
                      <span className={`ap-prev ${m}`}><i /><i /></span>{m === 'light' ? 'Light' : 'Dark'}
                    </button>
                  ))}
                </div>
              </div>
              <div className="row"><span>Accent colour</span>
                <div className="swatches">
                  {ACCENTS.map((a, i) => <button key={a.name} title={a.name} className={`swatch ${prefs.accent === i ? 'on' : ''}`} style={{ background: a.value }} onClick={() => set('accent', i)} aria-label={`${a.name} accent`} />)}
                </div>
              </div>
              <div className="row"><span>Reduce motion</span><Switch on={prefs.reduceMotion} onChange={(v) => set('reduceMotion', v)} /></div>
            </div>
          </>
        )}
        {pane === 'wallpaper' && (
          <>
            <h2 className="pane-title">Wallpaper</h2>
            <div className="wall-grid">
              {WALLPAPERS.map((w, i) => (
                <button key={w.name} className={`wall-card ${prefs.wallpaper === i ? 'on' : ''}`} onClick={() => set('wallpaper', i)}>
                  <span className="wall-prev" style={{ background: w.css }} />{w.name}
                </button>
              ))}
            </div>
          </>
        )}
        {pane === 'dock' && (
          <>
            <h2 className="pane-title">Desktop & Dock</h2>
            <div className="group">
              <div className="row"><span>Size</span><input type="range" min="40" max="68" value={prefs.dockSize} onChange={(e) => set('dockSize', +e.target.value)} aria-label="Dock size" /></div>
              <div className="row"><span>Magnification</span><Switch on={prefs.magnify} onChange={(v) => set('magnify', v)} /></div>
              <div className="row"><span>Reset all settings</span>
                <button className="btn small" onClick={() => { setPrefs(DEFAULT_PREFS); notify({ app: 'settings', title: 'Settings reset', body: 'Back to the defaults.' }) }}>Reset</button>
              </div>
            </div>
          </>
        )}
        {pane === 'about' && (
          <>
            <h2 className="pane-title">About</h2>
            <div className="group about-os-card">
              <Logo size={48} color="currentColor" />
              <div><b>ShyaumOS 2.0</b><small>A portfolio built as a desktop. React + hand-written CSS, no UI libraries.</small></div>
            </div>
            <div className="group">
              <div className="row"><span>Made by</span><span className="dim">{profile.name}</span></div>
              <div className="row"><span>Source</span><a href="https://github.com/ShyaumBhardwaj/Portfolio" target="_blank" rel="noreferrer">github.com/ShyaumBhardwaj/Portfolio</a></div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function Switch({ on, onChange }) {
  return <button role="switch" aria-checked={on} className={`switch ${on ? 'on' : ''}`} onClick={() => onChange(!on)}><span /></button>
}
