import React, { useEffect, useMemo, useState } from 'react'
import { projects, profile } from '../data/content.js'
import { Glyph, ProjectArt } from '../os/icons.jsx'
import { useOS } from '../App.jsx'

const SECTIONS = [
  { id: 'All', label: 'All Projects', icon: <Glyph.folder /> },
  { id: 'AI Tools', label: 'AI Tools', icon: <Glyph.bolt /> },
  { id: 'Research', label: 'Research', icon: <Glyph.flask /> },
]

export default function Projects({ params }) {
  const os = useOS()
  const [section, setSection] = useState('All')
  const [view, setView] = useState('grid')
  const [q, setQ] = useState('')
  const [openId, setOpenId] = useState(params?.project || null)

  useEffect(() => { if (params?.project) setOpenId(params.project) }, [params?.nonce, params?.project])

  const shown = useMemo(() => projects.filter((p) =>
    (section === 'All' || p.category === section) &&
    `${p.name} ${p.summary} ${p.stack.join(' ')}`.toLowerCase().includes(q.toLowerCase())), [section, q])

  const current = projects.find((p) => p.id === openId)

  return (
    <div className="finder">
      <aside className="sidebar">
        <div className="sb-head">Favourites</div>
        {SECTIONS.map((s) => (
          <button key={s.id} className={`sb-item ${section === s.id && !current ? 'on' : ''}`}
            onClick={() => { setSection(s.id); setOpenId(null) }}>
            {s.icon}<span>{s.label}</span>
            <em>{s.id === 'All' ? projects.length : projects.filter((p) => p.category === s.id).length}</em>
          </button>
        ))}
        <div className="sb-head">Repositories</div>
        {projects.map((p) => (
          <button key={p.id} className={`sb-item ${openId === p.id ? 'on' : ''}`} onClick={() => setOpenId(p.id)}>
            <span className="sb-dot" style={{ background: `linear-gradient(135deg, ${p.color[0]}, ${p.color[1]})` }} />
            <span>{p.repo}</span>
          </button>
        ))}
        <div className="sb-head">Elsewhere</div>
        <a className="sb-item" href={profile.github} target="_blank" rel="noreferrer"><Glyph.external /><span>All repos on GitHub</span></a>
      </aside>

      <div className="finder-main">
        <div className="toolbar">
          <button className="tb-btn" disabled={!current} onClick={() => setOpenId(null)} aria-label="Back"><Glyph.back /></button>
          <div className="tb-title">{current ? current.name : SECTIONS.find((s) => s.id === section).label}</div>
          {!current && (
            <>
              <div className="seg" role="group" aria-label="View">
                <button className={view === 'grid' ? 'on' : ''} onClick={() => setView('grid')} aria-label="Grid view"><Glyph.grid /></button>
                <button className={view === 'list' ? 'on' : ''} onClick={() => setView('list')} aria-label="List view"><Glyph.list /></button>
              </div>
              <label className="tb-search"><Glyph.search /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" aria-label="Search projects" /></label>
            </>
          )}
          {current && <a className="btn primary small" href={current.url} target="_blank" rel="noreferrer">View on GitHub <Glyph.external /></a>}
        </div>

        <div className="finder-content">
          {current ? <Detail p={current} os={os} /> : (
            <>
              {shown.length === 0 && <div className="empty">No projects match “{q}”.</div>}
              {view === 'grid' ? (
                <div className="proj-grid">
                  {shown.map((p, k) => (
                    <button key={p.id} className="proj-card" style={{ animationDelay: `${k * 60}ms` }} onClick={() => setOpenId(p.id)}>
                      <div className="proj-art"><ProjectArt glyph={p.glyph} color={p.color} /><span className="proj-cat">{p.category}</span></div>
                      <div className="proj-body">
                        <div className="proj-name">{p.name}</div>
                        <div className="proj-sum">{p.summary}</div>
                        <div className="chips">{p.stack.slice(0, 4).map((s) => <span key={s} className="chip">{s}</span>)}</div>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <table className="proj-table">
                  <thead><tr><th>Name</th><th>Kind</th><th>Stack</th></tr></thead>
                  <tbody>
                    {shown.map((p) => (
                      <tr key={p.id} onClick={() => setOpenId(p.id)} tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && setOpenId(p.id)}>
                        <td><span className="sb-dot" style={{ background: `linear-gradient(135deg, ${p.color[0]}, ${p.color[1]})` }} /> <b>{p.name}</b><div className="dim">{p.summary}</div></td>
                        <td>{p.category}</td>
                        <td className="dim">{p.stack.slice(0, 3).join(', ')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </>
          )}
        </div>
        {!current && <div className="statusbar">{shown.length} item{shown.length === 1 ? '' : 's'} · double-click a project on the desktop to jump straight in</div>}
      </div>
    </div>
  )
}

function Detail({ p, os }) {
  return (
    <article className="detail" key={p.id}>
      <div className="detail-hero" style={{ background: `linear-gradient(135deg, ${p.color[0]}33, ${p.color[1]}22)` }}>
        <div className="detail-head">
          <div className="detail-badge" style={{ background: `linear-gradient(135deg, ${p.color[0]}, ${p.color[1]})` }}><ProjectArt glyph={p.glyph} color={p.color} /></div>
          <div>
            <div className="kicker">{p.category} · github.com/ShyaumBhardwaj/{p.repo}</div>
            <h2>{p.name}</h2>
            <p className="lede">{p.summary}</p>
          </div>
        </div>
        <div className="stats">
          {p.stats.map((s) => <div key={s.label} className="stat"><b>{s.value}</b><span>{s.label}</span></div>)}
        </div>
      </div>

      {p.media && <figure className="media"><img src={p.media} alt={`${p.name} screenshot`} loading="lazy" /></figure>}
      {p.terminal && (
        <figure className="media term-media" aria-label="Example session">
          <div className="term-dots"><i /><i /><i /></div>
          <pre>{p.terminal.join('\n')}</pre>
        </figure>
      )}

      <p>{p.description}</p>
      <h3>Highlights</h3>
      <ul className="checks">{p.highlights.map((h) => <li key={h}><Glyph.check />{h}</li>)}</ul>
      <h3>Built with</h3>
      <div className="chips">{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
      <div className="detail-actions">
        <a className="btn primary" href={p.url} target="_blank" rel="noreferrer">Open repository <Glyph.external /></a>
        <a className="btn" href={`${p.url}#readme`} target="_blank" rel="noreferrer">Read the README</a>
        <button className="btn ghost" onClick={() => os.open('terminal', { cmd: `cat projects/${p.id}.md` })}>Open in Terminal</button>
      </div>
    </article>
  )
}
