import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

// Star cursor: a glowing four-point star with a soft halo that follows on a
// spring, a trail of twinkling stars while moving and a starburst on click.
// Only on mouse devices; off when the visitor prefers reduced motion.
const STAR = 'M12 0C12.9 6.6 17.4 11.1 24 12C17.4 12.9 12.9 17.4 12 24C11.1 17.4 6.6 12.9 0 12C6.6 11.1 11.1 6.6 12 0Z'
const DARK = ['#ffd66b', '#ffb3d1', '#c9b8ff', '#ffffff', '#ffc98a']
const LIGHT = ['#f0a20b', '#e0609a', '#7c5cf0', '#ff7a45', '#c84fd8']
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

export default function Cursor() {
  const [enabled] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [mode, setMode] = useState('') // '', 'is-link', 'is-card', 'is-down'
  const [visible, setVisible] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const hx = useSpring(x, { stiffness: 200, damping: 20, mass: 0.7 })
  const hy = useSpring(y, { stiffness: 200, damping: 20, mass: 0.7 })

  // Touch screens have no cursor: tap for a starburst, drag for a star trail.
  useEffect(() => {
    if (enabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let lx = 0, ly = 0
    const down = e => {
      if (e.pointerType === 'mouse') return
      lx = e.clientX; ly = e.clientY
      const n = 10
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + rand(-0.2, 0.2)
        const d = rand(34, 64)
        spawnStar(e.clientX, e.clientY, 'star-burst', rand(8, 15), {
          '--dx': `${Math.cos(a) * d}px`, '--dy': `${Math.sin(a) * d}px`, '--r': `${rand(-180, 180) | 0}deg`,
        })
      }
      spawnStar(e.clientX, e.clientY, 'star-flash', 40, {})
    }
    // touchmove keeps firing while the page scrolls (pointermove does not)
    const move = e => {
      const t = e.touches[0]
      if (!t) return
      const dx = t.clientX - lx, dy = t.clientY - ly
      if (dx * dx + dy * dy < 400) return
      lx = t.clientX; ly = t.clientY
      spawnStar(t.clientX + rand(-8, 8), t.clientY + rand(-8, 8), 'star-trail', rand(7, 13), {
        '--dx': `${rand(-14, 14)}px`, '--dy': `${rand(10, 30)}px`, '--r': `${rand(-120, 120) | 0}deg`,
        animationDuration: `${rand(0.7, 1.1)}s`,
      })
    }
    window.addEventListener('pointerdown', down, { passive: true })
    window.addEventListener('touchmove', move, { passive: true })
    return () => {
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('touchmove', move)
    }
  }, [enabled])

  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.add('fun-cursor')
    let lx = 0, ly = 0

    const move = e => {
      x.set(e.clientX); y.set(e.clientY); setVisible(true)
      const dx = e.clientX - lx, dy = e.clientY - ly
      if (dx * dx + dy * dy > 500) {
        lx = e.clientX; ly = e.clientY
        spawnStar(e.clientX + rand(-6, 6), e.clientY + rand(-6, 6), 'star-trail', rand(6, 14), {
          '--dx': `${rand(-14, 14)}px`, '--dy': `${rand(10, 30)}px`, '--r': `${rand(-120, 120) | 0}deg`,
          animationDuration: `${rand(0.7, 1.1)}s`,
        })
      }
      const t = e.target.closest?.('a, button, .filter')
      setMode(m => (m === 'is-down' ? m : t ? 'is-link' : e.target.closest?.('.spot') ? 'is-card' : ''))
    }
    const down = e => {
      setMode('is-down')
      const n = 12
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + rand(-0.2, 0.2)
        const d = rand(40, 80)
        spawnStar(e.clientX, e.clientY, 'star-burst', rand(8, 16), {
          '--dx': `${Math.cos(a) * d}px`, '--dy': `${Math.sin(a) * d}px`, '--r': `${rand(-180, 180) | 0}deg`,
        })
      }
      spawnStar(e.clientX, e.clientY, 'star-flash', 46, {})
    }
    // Scrolling moves the page under a still mouse: refresh the hover state
    // and keep the star trail going so the cursor feels alive everywhere.
    let lastScroll = 0
    const scroll = () => {
      const cx = x.get(), cy = y.get()
      if (cx < 0) return
      const el = document.elementFromPoint(cx, cy)
      setMode(m => (m === 'is-down' ? m : el?.closest('a, button, .filter') ? 'is-link' : el?.closest('.spot') ? 'is-card' : ''))
      const now = performance.now()
      if (now - lastScroll > 45) {
        lastScroll = now
        spawnStar(cx + rand(-10, 10), cy + rand(-10, 10), 'star-trail', rand(6, 12), {
          '--dx': `${rand(-16, 16)}px`, '--dy': `${rand(-30, 30)}px`, '--r': `${rand(-120, 120) | 0}deg`,
          animationDuration: `${rand(0.6, 1)}s`,
        })
      }
    }
    const up = () => setMode('')
    const leave = () => setVisible(false)

    window.addEventListener('mousemove', move, { passive: true })
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)
    window.addEventListener('scroll', scroll, { passive: true })
    document.addEventListener('mouseleave', leave)
    return () => {
      document.documentElement.classList.remove('fun-cursor')
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
      window.removeEventListener('scroll', scroll)
      document.removeEventListener('mouseleave', leave)
    }
  }, [enabled, x, y])

  if (!enabled) return null
  return (
    <div className={`cur ${mode} ${visible ? 'on' : ''}`} aria-hidden="true">
      <motion.div className="cur-halo" style={{ x: hx, y: hy }}><span /></motion.div>
      <motion.div className="cur-star" style={{ x, y }}>
        <svg viewBox="0 0 24 24">
          <defs>
            <linearGradient id="starGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffe7a3" />
              <stop offset=".5" stopColor="#ffb3d1" />
              <stop offset="1" stopColor="#b9a4ff" />
            </linearGradient>
          </defs>
          <path d={STAR} fill="url(#starGrad)" />
        </svg>
      </motion.div>
    </div>
  )
}
