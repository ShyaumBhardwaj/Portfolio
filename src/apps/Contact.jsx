import React, { useEffect, useState } from 'react'
import { profile } from '../data/content.js'
import { Glyph } from '../os/icons.jsx'

// Composes an email in the visitor's own mail app. Nothing is sent from this page.
export default function Contact({ params }) {
  const [from, setFrom] = useState('')
  const [subject, setSubject] = useState(params?.subject || '')
  const [body, setBody] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => { if (params?.subject) setSubject(params.subject) }, [params?.nonce, params?.subject])

  const href = `mailto:${profile.email}?subject=${encodeURIComponent(subject || 'Hello from your portfolio')}&body=${encodeURIComponent(
    `${body}${from ? `\n\n— ${from}` : ''}`)}`

  async function copy() {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { /* clipboard blocked */ }
  }

  return (
    <div className="mail">
      <div className="toolbar">
        <div className="tb-title">New Message</div>
        <a className="btn primary small" href={href}>Send ↗</a>
      </div>
      <div className="mail-fields">
        <label><span>To:</span><span className="to-pill">{profile.name} &lt;{profile.email}&gt;</span>
          <button className="icon-btn" onClick={copy} aria-label="Copy email address">{copied ? <Glyph.check /> : <Glyph.copy />}</button></label>
        <label><span>From:</span><input value={from} onChange={(e) => setFrom(e.target.value)} placeholder="Your name" /></label>
        <label><span>Subject:</span><input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Hello from your portfolio" /></label>
      </div>
      <textarea className="mail-body" value={body} onChange={(e) => setBody(e.target.value)}
        placeholder={`Hi ${profile.first},\n\n`} aria-label="Message" />
      <div className="mail-foot">
        <span>Send opens your own email app with this message filled in.</span>
        <span className="mail-links">
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        </span>
      </div>
    </div>
  )
}
