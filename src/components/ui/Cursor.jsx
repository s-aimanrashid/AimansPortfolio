import { useEffect } from 'react'

// Subtle star effects on top of the normal pointer: a few small stars fade
// out behind the mouse as it moves, and a small starburst appears on click.
// On touch screens a tap gives the starburst and a drag leaves the trail.
// Nothing runs when the visitor prefers reduced motion.
const STAR = 'M12 0C12.9 6.6 17.4 11.1 24 12C17.4 12.9 12.9 17.4 12 24C11.1 17.4 6.6 12.9 0 12C6.6 11.1 11.1 6.6 12 0Z'
const DARK = ['#ffd66b', '#8fc1ff', '#c9b8ff', '#ffffff']
const LIGHT = ['#e9a100', '#2f7cf6', '#6a45e8', '#0ea5e9']
const rand = (a, b) => a + Math.random() * (b - a)

function spawnStar(x, y, cls, size, vars) {
  const el = document.createElement('span')
  el.className = cls
  el.setAttribute('aria-hidden', 'true')
  const pal = document.documentElement.dataset.theme === 'light' ? LIGHT : DARK
  const color = pal[(Math.random() * pal.length) | 0]
  el.innerHTML = `<svg viewBox="0 0 24 24" width="${size}" height="${size}"><path d="${STAR}" fill="${color}"/></svg>`
  Object.assign(el.style, { left: `${x}px`, top: `${y}px`, color }, vars)
  el.addEventListener('animationend', () => el.remove())
  document.body.appendChild(el)
}

function burst(x, y) {
  const n = 8
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + rand(-0.2, 0.2)
    const d = rand(26, 46)
    spawnStar(x, y, 'star-burst', rand(7, 11), {
      '--dx': `${Math.cos(a) * d}px`, '--dy': `${Math.sin(a) * d}px`, '--r': `${rand(-180, 180) | 0}deg`,
    })
  }
}

function trail(x, y) {
  spawnStar(x + rand(-6, 6), y + rand(-6, 6) + 14, 'star-trail', rand(5, 9), {
    '--dx': `${rand(-10, 10)}px`, '--dy': `${rand(8, 20)}px`, '--r': `${rand(-90, 90) | 0}deg`,
    animationDuration: `${rand(0.6, 0.9)}s`,
  })
}

export default function Cursor() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let lx = -999, ly = -999
    const far = (x, y, d2) => {
      const dx = x - lx, dy = y - ly
      if (dx * dx + dy * dy < d2) return false
      lx = x; ly = y
      return true
    }

    const mouseMove = e => { if (far(e.clientX, e.clientY, 2200)) trail(e.clientX, e.clientY) }
    const down = e => { lx = e.clientX; ly = e.clientY; burst(e.clientX, e.clientY) }
    // touchmove keeps firing while the page scrolls (pointermove does not)
    const touchMove = e => {
      const t = e.touches[0]
      if (t && far(t.clientX, t.clientY, 900)) trail(t.clientX, t.clientY - 14)
    }

    window.addEventListener('mousemove', mouseMove, { passive: true })
    window.addEventListener('pointerdown', down, { passive: true })
    window.addEventListener('touchmove', touchMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', mouseMove)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('touchmove', touchMove)
    }
  }, [])

  return null
}
