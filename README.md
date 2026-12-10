# ShyaumOS

The portfolio of **Shyaum Bhardwaj**, AI/ML engineer, built as a small desktop operating system in the browser.

**Live:** [portfolio-8izi.vercel.app](https://portfolio-8izi.vercel.app/)

## What's inside

| | |
| --- | --- |
| **Desktop** | Boot screen, menu bar with working menus, widgets, desktop icons (double-click to open), right-click menu |
| **Windows** | Drag, resize from any edge, minimize to the dock, zoom, focus order, open and close animations |
| **Dock** | Magnification, running indicators, launch bounce, links to GitHub and LinkedIn |
| **Spotlight** | <kbd>⌘K</kbd>, <kbd>Ctrl K</kbd> or <kbd>/</kbd> to search apps, projects, experience and actions |
| **Control Center** | Dark/light mode, accent colour, wallpaper, dock size, reduce motion |
| **Phones** | A home screen with full-screen apps |

### Apps

- **Projects**: a Finder-style browser for my featured GitHub work, with grid and list views, search and a detail page for each project
- **About Me**: who I am, featured work, toolkit and recognition
- **Experience**: work timeline, education and awards
- **Terminal**: a zsh-style shell with a small file system, tab completion and history. Try `help`, `neofetch`, `cat projects/recall.md` or `sudo hire-shyaum`
- **Notes**, **Mail** (composes an email in your own mail app) and **System Settings**

Settings are saved in the browser.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

Built with React and hand-written CSS. No UI kit or animation library.

## Edit the content

Everything the OS shows (profile, projects, experience, awards, the "Currently" notes) lives in [`src/data/content.js`](src/data/content.js). Project screenshots go in `public/projects/`.

```text
src/
├── App.jsx          window manager and OS state
├── os/              menu bar, dock, windows, desktop, Spotlight, Control Center, icons
├── apps/            Projects, About, Experience, Terminal, Notes, Mail, Settings
├── data/content.js  all portfolio content
└── styles.css       themes and styles
```
