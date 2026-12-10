import React from 'react'
import { profile, skills, projects, awards } from '../data/content.js'
import { Glyph, ProjectArt } from '../os/icons.jsx'
import { useOS } from '../App.jsx'

export default function About() {
  const os = useOS()
  return (
    <div className="scroll about">
      <header className="about-hero">
        <div className="avatar" aria-hidden="true">SB</div>
        <div className="about-id">
          <div className="badge-open"><span className="pulse" /> Open to full-time roles · 2027</div>
          <h1>{profile.name}</h1>
          <p className="about-role">{profile.role} · {profile.tagline}</p>
          <div className="about-meta">
            <span><Glyph.pin /> {profile.location}</span>
            <span><Glyph.cap /> UofGuelph CS · Math minor</span>
          </div>
        </div>
      </header>

      <div className="about-actions">
        <button className="btn primary" onClick={() => os.open('projects')}>See my projects</button>
        <button className="btn" onClick={() => os.open('experience')}>Experience</button>
        <button className="btn" onClick={() => os.open('contact')}>Get in touch</button>
        <a className="btn ghost" href={profile.github} target="_blank" rel="noreferrer">GitHub <Glyph.external /></a>
        <a className="btn ghost" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <Glyph.external /></a>
      </div>

      <section className="quick-stats">
        <div><b>3</b><span>co-op terms at RBC</span></div>
        <div><b>5</b><span>courses as a TA</span></div>
        <div><b>1st</b><span>RBC Pow-Her hackathon</span></div>
        <div><b>3</b><span>public AI projects</span></div>
      </section>

      <section>
        <h3>About</h3>
        {profile.bio.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
      </section>

      <section>
        <h3>Featured work</h3>
        <div className="mini-projects">
          {projects.map((p) => (
            <button key={p.id} className="mini-proj" onClick={() => os.open('projects', { project: p.id })}>
              <span className="mini-art"><ProjectArt glyph={p.glyph} color={p.color} /></span>
              <span><b>{p.name}</b><small>{p.summary}</small></span>
            </button>
          ))}
        </div>
      </section>

      <section>
        <h3>Toolkit</h3>
        <div className="skill-groups">
          {skills.map((g) => (
            <div key={g.group} className="skill-group">
              <div className="kicker">{g.group}</div>
              <div className="chips">{g.items.map((s) => <span key={s} className="chip">{s}</span>)}</div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3>Recognition</h3>
        {awards.map((a) => (
          <div key={a.title} className="award"><Glyph.award /><div><b>{a.title}</b><p>{a.detail}</p></div></div>
        ))}
      </section>
    </div>
  )
}
