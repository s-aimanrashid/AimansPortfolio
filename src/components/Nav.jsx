import { useState } from 'react'
import { profile } from '../data'

const links = [
  ['#about', 'About'],
  ['#experience', 'Experience'],
  ['#work', 'Work'],
  ['#skills', 'Skills'],
  ['#contact', 'Contact'],
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  const toggleTheme = () => {
    const root = document.documentElement
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
    localStorage.setItem('theme', root.dataset.theme)
  }

  return (
    <nav>
      <div className="wrap">
        <a href="#top" className="logo">{profile.short}<span>.</span></a>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <div className={`links${open ? ' open' : ''}`}>
            {links.map(([href, label]) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
            ))}
            <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme">◐</button>
          </div>
          <button className="icon-btn menu-btn" onClick={() => setOpen(o => !o)} aria-label="Open menu">☰</button>
        </div>
      </div>
    </nav>
  )
}
