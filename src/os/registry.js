import { profile } from '../data/content.js'

// Apps the OS knows about. `external` apps open a link instead of a window.
export const APPS = {
  projects: { title: 'Projects', icon: 'projects', size: [940, 620], min: [520, 360] },
  about: { title: 'About Me', icon: 'about', size: [760, 600], min: [420, 360] },
  experience: { title: 'Experience', icon: 'experience', size: [860, 620], min: [480, 360] },
  terminal: { title: 'Terminal', icon: 'terminal', size: [700, 450], min: [380, 240] },
  notes: { title: 'Notes', icon: 'notes', size: [760, 500], min: [440, 300] },
  contact: { title: 'Mail', icon: 'contact', size: [620, 560], min: [420, 380] },
  settings: { title: 'System Settings', icon: 'settings', size: [760, 540], min: [520, 360] },
  aboutos: { title: 'About ShyaumOS', icon: 'about_os', size: [340, 480], min: [340, 480], fixed: true, hidden: true },
  github: { title: 'GitHub', icon: 'github', external: profile.github },
  linkedin: { title: 'LinkedIn', icon: 'linkedin', external: profile.linkedin },
}

export const DOCK = ['projects', 'about', 'experience', 'terminal', 'notes', 'contact', 'settings', '|', 'github', 'linkedin']

export const ACCENTS = [
  { name: 'Blue', value: '#0a84ff' },
  { name: 'Purple', value: '#bf5af2' },
  { name: 'Pink', value: '#ff375f' },
  { name: 'Orange', value: '#ff9f0a' },
  { name: 'Yellow', value: '#ffd60a' },
  { name: 'Green', value: '#30d158' },
  { name: 'Graphite', value: '#8e8e93' },
]

export const WALLPAPERS = [
  { name: 'Aurora', css: 'radial-gradient(60% 80% at 15% 20%, #2dd4bf 0%, transparent 60%), radial-gradient(55% 70% at 85% 30%, #8b5cf6 0%, transparent 60%), radial-gradient(70% 70% at 50% 110%, #0ea5e9 0%, transparent 60%), #0b1023' },
  { name: 'Sunset', css: 'radial-gradient(70% 60% at 20% 90%, #f97316 0%, transparent 60%), radial-gradient(60% 60% at 85% 15%, #db2777 0%, transparent 60%), radial-gradient(80% 80% at 50% 50%, #7c3aed 0%, transparent 70%), #1a0b2e' },
  { name: 'Lagoon', css: 'radial-gradient(70% 70% at 80% 80%, #22d3ee 0%, transparent 60%), radial-gradient(60% 70% at 10% 10%, #3b82f6 0%, transparent 60%), radial-gradient(60% 60% at 40% 60%, #10b981 0%, transparent 65%), #04202b' },
  { name: 'Ember', css: 'radial-gradient(60% 70% at 80% 20%, #ef4444 0%, transparent 60%), radial-gradient(70% 70% at 20% 80%, #f59e0b 0%, transparent 60%), #1c0a05' },
  { name: 'Graphite', css: 'radial-gradient(70% 70% at 30% 20%, #4b5563 0%, transparent 60%), radial-gradient(70% 70% at 80% 90%, #1f2937 0%, transparent 60%), #0a0a0b' },
  { name: 'Daylight', css: 'radial-gradient(70% 70% at 20% 10%, #bae6fd 0%, transparent 60%), radial-gradient(60% 70% at 90% 30%, #fbcfe8 0%, transparent 60%), radial-gradient(70% 60% at 50% 100%, #c7d2fe 0%, transparent 60%), #eef2ff' },
]

export const DEFAULT_PREFS = {
  appearance: 'dark',
  accent: 0,
  wallpaper: 0,
  magnify: true,
  dockSize: 52,
  reduceMotion: false,
}
