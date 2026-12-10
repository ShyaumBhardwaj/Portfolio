import React, { useEffect, useRef, useState } from 'react'
import { useOS } from '../App.jsx'
import { APPS, ACCENTS, WALLPAPERS } from '../os/registry.js'
import { profile, projects, experience, skills, now } from '../data/content.js'

// A tiny read-only file system built from the portfolio content.
const FS = {
  '~': ['about.md', 'experience.md', 'contact.txt', 'now.md', 'projects/'],
  '~/projects': projects.map((p) => `${p.id}.md`),
}
const FILES = {
  'about.md': () => [`# ${profile.name}`, `${profile.role} · ${profile.location}`, '', ...profile.bio.flatMap((b) => [b, ''])],
  'experience.md': () => experience.flatMap((e) => [`## ${e.org} · ${e.role}`, `   ${e.when}`, ...e.points.map((p) => `   - ${p}`), '']),
  'contact.txt': () => [`email     ${profile.email}`, `github    ${profile.github}`, `linkedin  ${profile.linkedin}`],
  'now.md': () => now.map((n) => `- ${n.title}: ${n.text}`),
  ...Object.fromEntries(projects.map((p) => [`projects/${p.id}.md`, () => [
    `# ${p.name}`, p.summary, '', p.description, '', ...p.highlights.map((h) => `- ${h}`), '', `stack: ${p.stack.join(', ')}`, `repo:  ${p.url}`,
  ]])),
}

const COMMANDS = {
  help: 'list commands',
  whoami: 'who is this',
  ls: 'list files',
  cd: 'change directory',
  cat: 'print a file',
  open: 'open an app or project (open projects, open recall)',
  projects: 'list projects',
  experience: 'list roles',
  skills: 'list skills',
  neofetch: 'system info',
  theme: 'theme dark | light',
  accent: `accent <${ACCENTS.map((a) => a.name.toLowerCase()).join('|')}>`,
  wallpaper: 'wallpaper next | <name>',
  contact: 'how to reach me',
  date: 'print the date',
  echo: 'print text',
  history: 'show command history',
  clear: 'clear the screen',
  exit: 'close this window',
}

export default function Terminal({ params, windowId }) {
  const os = useOS()
  const [cwd, setCwd] = useState('~')
  const [lines, setLines] = useState(() => [
    { t: `Last login: ${new Date().toDateString()} on ttys001` },
    { t: `Welcome to ShyaumOS. Type 'help' to see what you can do, or try 'neofetch'.`, c: 'dim' },
  ])
  const [input, setInput] = useState('')
  const [hist, setHist] = useState([])
  const [hi, setHi] = useState(-1)
  const scroller = useRef(null)
  const field = useRef(null)

  useEffect(() => { scroller.current?.scrollTo(0, scroller.current.scrollHeight) }, [lines])
  useEffect(() => { if (os.focused === windowId) field.current?.focus() }, [os.focused, windowId])
  useEffect(() => { if (params?.cmd) run(params.cmd) // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params?.nonce])

  const prompt = (dir) => `shyaum@ShyaumOS ${dir} %`
  const out = (...xs) => xs.map((t) => (typeof t === 'string' ? { t } : t))

  function resolve(path) {
    if (!path) return null
    const p = path.replace(/^\.\//, '').replace(/^~\//, '')
    if (cwd === '~/projects' && !p.startsWith('projects/')) return `projects/${p}`
    return p
  }

  function exec(raw) {
    const [cmd, ...args] = raw.trim().split(/\s+/)
    const arg = args.join(' ')
    switch ((cmd || '').toLowerCase()) {
      case '': return []
      case 'help':
        return out('Available commands:', ...Object.entries(COMMANDS).map(([k, v]) => ({ t: `  ${k.padEnd(12)}${v}`, c: 'dim' })),
          { t: 'Tip: Tab completes, ↑/↓ walk through history. There may be a secret or two.', c: 'accent' })
      case 'whoami': return out(`${profile.name} — ${profile.role}`, { t: profile.status, c: 'dim' })
      case 'ls': {
        const dir = arg ? (arg.replace(/\/$/, '') === 'projects' || arg === '~/projects' ? '~/projects' : null) : cwd
        if (!dir || !FS[dir]) return out({ t: `ls: ${arg}: No such file or directory`, c: 'err' })
        return out({ t: FS[dir].join('    '), c: 'files' })
      }
      case 'cd':
        if (!arg || arg === '~' || arg === '..') { setCwd('~'); return [] }
        if (arg.replace(/\/$/, '') === 'projects' || arg === '~/projects') { setCwd('~/projects'); return [] }
        return out({ t: `cd: no such directory: ${arg}`, c: 'err' })
      case 'cat': {
        const f = FILES[resolve(arg)]
        if (!arg) return out({ t: 'usage: cat <file>', c: 'err' })
        return f ? out(...f()) : out({ t: `cat: ${arg}: No such file`, c: 'err' })
      }
      case 'open': {
        const a = arg.toLowerCase()
        const appId = Object.keys(APPS).find((id) => id === a || APPS[id].title.toLowerCase() === a)
        const proj = projects.find((p) => p.id === a || p.repo === a || p.name.toLowerCase() === a)
        if (proj) { os.open('projects', { project: proj.id }); return out({ t: `Opening ${proj.name}…`, c: 'dim' }) }
        if (appId) { os.open(appId); return out({ t: `Opening ${APPS[appId].title}…`, c: 'dim' }) }
        return out({ t: `open: unknown app '${arg}'. Try: ${Object.keys(APPS).filter((k) => !APPS[k].hidden).join(', ')}`, c: 'err' })
      }
      case 'projects': return out(...projects.map((p) => ({ t: `${p.id.padEnd(10)}${p.name} — ${p.summary}` })), { t: "Run 'open <name>' to view one.", c: 'dim' })
      case 'experience': return out(...experience.map((e) => ({ t: `${e.when.padEnd(20)}${e.org} · ${e.role}` })))
      case 'skills': return out(...skills.map((g) => ({ t: `${g.group.padEnd(13)}${g.items.join(', ')}` })))
      case 'contact': return out(...FILES['contact.txt'](), { t: "Or run 'open mail'.", c: 'dim' })
      case 'date': return out(new Date().toString())
      case 'echo': return out(arg)
      case 'history': return out(...hist.map((h, i) => `${String(i + 1).padStart(4)}  ${h}`))
      case 'theme':
        if (arg !== 'dark' && arg !== 'light') return out({ t: 'usage: theme dark | light', c: 'err' })
        os.setPrefs((p) => ({ ...p, appearance: arg })); return out({ t: `Appearance set to ${arg}.`, c: 'dim' })
      case 'accent': {
        const i = ACCENTS.findIndex((a) => a.name.toLowerCase() === arg.toLowerCase())
        if (i < 0) return out({ t: COMMANDS.accent, c: 'err' })
        os.setPrefs((p) => ({ ...p, accent: i })); return out({ t: `Accent set to ${ACCENTS[i].name}.`, c: 'dim' })
      }
      case 'wallpaper': {
        const i = arg === 'next' || !arg ? (os.prefs.wallpaper + 1) % WALLPAPERS.length : WALLPAPERS.findIndex((w) => w.name.toLowerCase() === arg.toLowerCase())
        if (i < 0) return out({ t: `wallpaper: try one of ${WALLPAPERS.map((w) => w.name.toLowerCase()).join(', ')}`, c: 'err' })
        os.setPrefs((p) => ({ ...p, wallpaper: i })); return out({ t: `Wallpaper: ${WALLPAPERS[i].name}`, c: 'dim' })
      }
      case 'neofetch': return neofetch()
      case 'clear': setLines([]); return null
      case 'exit': os.close(windowId); return []
      case 'sudo':
        if (/hire/.test(arg)) { os.open('contact', { subject: 'Let’s talk about a role' }); return out({ t: 'Permission granted. Opening Mail… 🚀', c: 'accent' }) }
        return out({ t: `sudo: ${profile.first} is not in the sudoers file. This incident will be reported.`, c: 'err' })
      case 'rm': return out({ t: 'rm: nice try. This portfolio is read-only.', c: 'err' })
      case 'f1': case 'vroom': return out({ t: '🏎️  Lights out and away we go.', c: 'accent' })
      case 'coffee': return out({ t: '☕ Brewing… this OS runs on it.', c: 'accent' })
      default: return out({ t: `zsh: command not found: ${cmd}. Type 'help'.`, c: 'err' })
    }
  }

  function neofetch() {
    const art = ['   ____  ', '  / ___| ', '  \\___ \\ ', '   ___) |', '  |____/ ', '         ']
    const info = [
      ['', `shyaum@ShyaumOS`],
      ['OS', 'ShyaumOS 2.0 (Guelph)'],
      ['Host', 'University of Guelph, CS + Math'],
      ['Uptime', '3 RBC co-op terms'],
      ['Shell', 'zsh, Python, TypeScript'],
      ['Focus', 'LLMs · RAG · vision-language'],
      ['Status', 'open to full-time roles (2027)'],
    ]
    return info.map(([k, v], i) => ({ t: `${(art[i] || '         ')}  ${k ? `${k}: ` : ''}${v}`, c: i === 0 ? 'accent' : '', neo: true }))
  }

  function run(cmd) {
    const res = exec(cmd)
    const echo = { t: `${prompt(cwd)} ${cmd}`, c: 'cmd' }
    if (cmd.trim()) setHist((h) => [...h, cmd])
    setHi(-1)
    if (res === null) return // cleared
    setLines((ls) => [...ls, echo, ...res])
  }

  function complete() {
    const parts = input.split(/\s+/)
    if (parts.length === 1) {
      const m = Object.keys(COMMANDS).filter((c) => c.startsWith(parts[0]))
      if (m.length === 1) setInput(`${m[0]} `)
      else if (m.length > 1) setLines((ls) => [...ls, { t: m.join('    '), c: 'dim' }])
      return
    }
    const last = parts[parts.length - 1]
    const pool = parts[0] === 'open'
      ? [...Object.keys(APPS).filter((k) => !APPS[k].hidden), ...projects.map((p) => p.id)]
      : [...(FS[cwd] || []), ...(cwd === '~' ? FS['~/projects'].map((f) => `projects/${f}`) : [])]
    const m = pool.filter((f) => f.startsWith(last))
    if (m.length === 1) setInput([...parts.slice(0, -1), m[0]].join(' '))
    else if (m.length > 1) setLines((ls) => [...ls, { t: m.join('    '), c: 'dim' }])
  }

  function onKey(e) {
    if (e.key === 'Enter') { e.preventDefault(); run(input); setInput('') }
    else if (e.key === 'Tab') { e.preventDefault(); complete() }
    else if (e.key === 'ArrowUp') { e.preventDefault(); if (!hist.length) return; const n = hi < 0 ? hist.length - 1 : Math.max(0, hi - 1); setHi(n); setInput(hist[n]) }
    else if (e.key === 'ArrowDown') { e.preventDefault(); if (hi < 0) return; const n = hi + 1; if (n >= hist.length) { setHi(-1); setInput('') } else { setHi(n); setInput(hist[n]) } }
    else if (e.key.toLowerCase() === 'l' && e.ctrlKey) { e.preventDefault(); setLines([]) }
  }

  return (
    <div className="terminal" onClick={() => window.getSelection()?.toString() || field.current?.focus()}>
      <div className="term-scroll" ref={scroller}>
        {lines.map((l, i) => <div key={i} className={`tline ${l.c || ''} ${l.neo ? 'neo' : ''}`}>{l.t}</div>)}
        <div className="term-input">
          <span className="ps1">{prompt(cwd)}</span>
          <input ref={field} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={onKey}
            spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label="Terminal input" />
        </div>
      </div>
    </div>
  )
}
