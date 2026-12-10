import React from 'react'
import { Logo } from '../os/icons.jsx'
import { useOS } from '../App.jsx'
import { profile } from '../data/content.js'

export default function AboutOS() {
  const os = useOS()
  return (
    <div className="about-os">
      <div className="about-os-logo"><Logo size={72} color="currentColor" /></div>
      <h2>ShyaumOS</h2>
      <div className="dim">Version 2.0 (Guelph)</div>
      <dl>
        <dt>Engineer</dt><dd>{profile.name}</dd>
        <dt>Chip</dt><dd>Coffee, roasted in Ontario</dd>
        <dt>Memory</dt><dd>Spaced repetition, SM-2</dd>
        <dt>Graphics</dt><dd>Hand-written CSS</dd>
        <dt>Status</dt><dd>Open to full-time roles</dd>
      </dl>
      <button className="btn" onClick={() => os.open('settings', { pane: 'about' })}>More Info…</button>
      <small className="dim">™ and © 2026 Shyaum Bhardwaj.<br />Not affiliated with any real operating system.</small>
    </div>
  )
}
