import React, { useState } from 'react'
import { now, profile } from '../data/content.js'

const NOTES = [
  {
    id: 'now',
    title: 'Currently',
    date: 'Pinned',
    body: () => (
      <>
        <h2>Currently</h2>
        {now.map((n) => <p key={n.title}><b>{n.title}.</b> {n.text}</p>)}
      </>
    ),
  },
  {
    id: 'ask',
    title: 'Ask me about',
    date: 'Pinned',
    body: () => (
      <>
        <h2>Ask me about</h2>
        <ul className="note-checks">
          <li>Why the LLM in my finance copilot never does arithmetic</li>
          <li>How 0.93 accuracy hid a model that never found a single crossing</li>
          <li>What it takes to ship LLM tools inside a regulated bank</li>
          <li>Teaching data structures to large first-year cohorts</li>
        </ul>
      </>
    ),
  },
  {
    id: 'site',
    title: 'How this site works',
    date: 'Today',
    body: () => (
      <>
        <h2>How this site works</h2>
        <p>ShyaumOS is a small desktop environment built from scratch in React and plain CSS. No UI kit, no animation library.</p>
        <ul>
          <li>Drag windows by the title bar, resize from any edge, double-click to zoom.</li>
          <li><kbd>⌘K</kbd> or <kbd>/</kbd> opens Spotlight to search everything.</li>
          <li>Right-click the desktop for wallpapers and dark mode.</li>
          <li>The Terminal has a file system. Try <code>cat projects/recall.md</code>, <code>neofetch</code> or <code>sudo hire-shyaum</code>.</li>
          <li>Settings are remembered in your browser.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'offhours',
    title: 'Off hours',
    date: 'Yesterday',
    body: () => (
      <>
        <h2>Off hours</h2>
        <ul>{profile.interests.map((i) => <li key={i}>{i}</li>)}</ul>
      </>
    ),
  },
]

export default function Notes() {
  const [id, setId] = useState('now')
  const note = NOTES.find((n) => n.id === id)
  return (
    <div className="split notes">
      <aside className="sidebar notes-list">
        <div className="sb-head">Notes</div>
        {NOTES.map((n) => (
          <button key={n.id} className={`note-item ${id === n.id ? 'on' : ''}`} onClick={() => setId(n.id)}>
            <b>{n.title}</b><small>{n.date}</small>
          </button>
        ))}
      </aside>
      <div className="scroll pane note-body">{note.body()}</div>
    </div>
  )
}
