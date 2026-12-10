import React, { useEffect, useState } from 'react'
import { Logo } from './icons.jsx'

export default function Boot({ onDone }) {
  const [p, setP] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const total = reduce ? 300 : 1600
    const start = performance.now()
    let raf
    const tick = (t) => {
      const k = Math.min(1, (t - start) / total)
      setP(1 - Math.pow(1 - k, 2))
      if (k < 1) raf = requestAnimationFrame(tick)
      else finish()
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function finish() {
    setLeaving(true)
    setTimeout(onDone, 380)
  }

  return (
    <div className={`boot ${leaving ? 'leaving' : ''}`} onClick={finish} role="status" aria-label="Starting ShyaumOS">
      <Logo size={84} />
      <div className="boot-bar"><div style={{ width: `${p * 100}%` }} /></div>
      <div className="boot-hint">Click to skip</div>
    </div>
  )
}
