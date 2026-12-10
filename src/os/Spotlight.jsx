import React, { useEffect, useMemo, useRef, useState } from 'react'
import { useOS } from '../App.jsx'
import { APPS, WALLPAPERS } from './registry.js'
import { AppIcon, Glyph, ProjectArt } from './icons.jsx'
import { projects, experience, profile } from '../data/content.js'

export default function Spotlight({ onClose }) {
  const os = useOS()
  const [q, setQ] = useState('')
  const [i, setI] = useState(0)
  const input = useRef(null)
  useEffect(() => { input.current?.focus() }, [])

  const all = useMemo(() => [
    ...Object.entries(APPS).filter(([, a]) => !a.hidden).map(([id, a]) => ({
      kind: 'Applications', title: a.title, sub: a.external ? 'Opens in a new tab' : 'Application',
      icon: AppIcon[a.icon]({ size: 26 }), run: () => os.open(id), keys: a.title,
    })),
    ...projects.map((p) => ({
      kind: 'Projects', title: p.name, sub: p.summary,
      icon: <span className="sl-art"><ProjectArt glyph={p.glyph} color={p.color} /></span>,
      run: () => os.open('projects', { project: p.id }), keys: `${p.name} ${p.summary} ${p.description} ${p.stack.join(' ')} ${p.category}`,
    })),
    ...experience.map((e) => ({
      kind: 'Experience', title: `${e.role}`, sub: `${e.org} · ${e.when}`,
      icon: AppIcon.experience({ size: 26 }), run: () => os.open('experience'), keys: `${e.org} ${e.role} ${e.tags.join(' ')}`,
    })),
    { kind: 'Actions', title: os.prefs.appearance === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode', sub: 'Appearance',
      icon: <span className="sl-glyph">{os.prefs.appearance === 'dark' ? <Glyph.sun /> : <Glyph.moon />}</span>,
      run: () => os.setPrefs((p) => ({ ...p, appearance: p.appearance === 'dark' ? 'light' : 'dark' })), keys: 'theme dark light mode appearance' },
    { kind: 'Actions', title: 'Next Wallpaper', sub: 'Desktop',
      icon: <span className="sl-glyph"><Glyph.grid /></span>,
      run: () => os.setPrefs((p) => ({ ...p, wallpaper: (p.wallpaper + 1) % WALLPAPERS.length })), keys: 'wallpaper background desktop' },
    { kind: 'Actions', title: `Email ${profile.first}`, sub: profile.email,
      icon: AppIcon.contact({ size: 26 }), run: () => os.open('contact'), keys: 'email contact mail hire' },
  ], [os])

  const results = useMemo(() => {
    const s = q.trim().toLowerCase()
    if (!s) return all.filter((r) => r.kind === 'Projects' || (r.kind === 'Applications' && ['Projects', 'About Me', 'Experience', 'Terminal'].includes(r.title)))
    return all.filter((r) => `${r.title} ${r.sub} ${r.keys}`.toLowerCase().includes(s))
  }, [q, all])

  useEffect(() => setI(0), [q])

  function go(r) { if (!r) return; onClose(); r.run() }

  function onKey(e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); setI((x) => Math.min(results.length - 1, x + 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setI((x) => Math.max(0, x - 1)) }
    else if (e.key === 'Enter') go(results[i])
  }

  let last = null
  return (
    <div className="scrim" onPointerDown={onClose}>
      <div className="spotlight" onPointerDown={(e) => e.stopPropagation()} role="dialog" aria-label="Spotlight search">
        <div className="sl-input">
          <Glyph.search />
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey}
            placeholder="Search projects, experience, apps…" aria-label="Search" />
          <kbd>esc</kbd>
        </div>
        <div className="sl-results" role="listbox">
          {results.length === 0 && <div className="sl-empty">No results for “{q}”</div>}
          {results.map((r, k) => {
            const head = r.kind !== last ? <div className="sl-head" key={`h${r.kind}`}>{(last = r.kind) && (q ? r.kind : r.kind === 'Projects' ? 'Featured projects' : 'Suggested')}</div> : null
            return (
              <React.Fragment key={`${r.kind}${r.title}`}>
                {head}
                <button className={`sl-row ${k === i ? 'active' : ''}`} onMouseEnter={() => setI(k)} onClick={() => go(r)} role="option" aria-selected={k === i}>
                  {r.icon}
                  <span className="sl-text"><b>{r.title}</b><span>{r.sub}</span></span>
                  {k === i && <span className="sl-enter">↵</span>}
                </button>
              </React.Fragment>
            )
          })}
        </div>
      </div>
    </div>
  )
}
