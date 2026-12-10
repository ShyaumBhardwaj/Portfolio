import React from 'react'
import { useOS } from '../App.jsx'
import { APPS } from './registry.js'
import { AppIcon } from './icons.jsx'

export default function Notifications({ items, dismiss }) {
  const os = useOS()
  return (
    <div className="notifications" aria-live="polite">
      {items.map((n) => (
        <div key={n.id} className="toast" role="status">
          <button className="toast-main" onClick={() => { dismiss(n.id); if (n.app) os.open(n.app) }}>
            {AppIcon[APPS[n.app]?.icon || 'about_os']({ size: 34 })}
            <span className="toast-text">
              <span className="toast-top"><b>{n.title}</b><small>now</small></span>
              <span>{n.body}</span>
            </span>
          </button>
          <button className="toast-x" onClick={() => dismiss(n.id)} aria-label="Dismiss notification">×</button>
        </div>
      ))}
    </div>
  )
}
