import React, { useState } from 'react'
import { experience, profile, awards } from '../data/content.js'
import { Glyph } from '../os/icons.jsx'

const TABS = [
  { id: 'work', label: 'Work', icon: <Glyph.folder /> },
  { id: 'education', label: 'Education', icon: <Glyph.cap /> },
  { id: 'awards', label: 'Awards', icon: <Glyph.award /> },
]

export default function Experience() {
  const [tab, setTab] = useState('work')
  return (
    <div className="split">
      <aside className="sidebar">
        <div className="sb-head">Résumé</div>
        {TABS.map((t) => (
          <button key={t.id} className={`sb-item ${tab === t.id ? 'on' : ''}`} onClick={() => setTab(t.id)}>{t.icon}<span>{t.label}</span></button>
        ))}
        <div className="sb-foot">Full résumé available on request: <a href={`mailto:${profile.email}`}>{profile.email}</a></div>
      </aside>
      <div className="scroll pane">
        {tab === 'work' && (
          <>
            <h2 className="pane-title">Work experience</h2>
            <ol className="timeline">
              {experience.map((e) => (
                <li key={e.role} className={e.org === 'RBC' ? 'rbc' : ''}>
                  <span className="tl-dot" />
                  <div className="tl-when">{e.when}{e.current && <span className="now-pill">Now</span>}</div>
                  <div className="tl-card">
                    <div className="tl-org">{e.org}</div>
                    <div className="tl-role">{e.role}</div>
                    <ul>{e.points.map((p) => <li key={p.slice(0, 24)}>{p}</li>)}</ul>
                    <div className="chips">{e.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
                  </div>
                </li>
              ))}
            </ol>
          </>
        )}
        {tab === 'education' && (
          <>
            <h2 className="pane-title">Education</h2>
            <div className="tl-card big">
              <div className="tl-org">{profile.education.school}</div>
              <div className="tl-role">{profile.education.degree}</div>
              <div className="dim">{profile.education.minor} · {profile.education.when}</div>
              <ul>{profile.education.notes.map((n) => <li key={n}>{n}</li>)}</ul>
              <div className="kicker" style={{ marginTop: 14 }}>Relevant coursework</div>
              <div className="chips">{['Statistics', 'Modelling & Optimization', 'Data Structures & Algorithms', 'Systems Analysis & Design', 'Linear Algebra', 'Discrete Math', 'Financial Accounting'].map((c) => <span key={c} className="chip">{c}</span>)}</div>
            </div>
          </>
        )}
        {tab === 'awards' && (
          <>
            <h2 className="pane-title">Awards & competitions</h2>
            {awards.map((a) => <div key={a.title} className="award big"><Glyph.award /><div><b>{a.title}</b><p>{a.detail}</p></div></div>)}
            <div className="award big"><Glyph.star /><div><b>Nominated, Co-op Employee of the Year</b><p>For the Webmaster co-op in the University of Guelph History Department.</p></div></div>
          </>
        )}
      </div>
    </div>
  )
}
