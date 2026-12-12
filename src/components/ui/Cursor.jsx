import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

// Playful cursor: a dot, a springy ring that swells over links and cards,
// a sparkle trail while moving and a little heart/star burst on click.
// Only on mouse devices; off when the visitor prefers reduced motion.
const TRAIL = ['✦', '✧', '♡', '⋆']
const BURST = ['♡', '✦', '✿', '⋆', '♡', '✧', '✦', '♡']

function spawn(x, y, ch, cls, style = {}) {
  const el = document.createElement('span')
  el.className = cls
  el.textContent = ch
  el.setAttribute('aria-hidden', 'true')
  Object.assign(el.style, { left: `${x}px`, top: `${y}px` }, style)
  el.addEventListener('animationend', () => el.remove())
  document.body.appendChild(el)
}

export default function Cursor() {
  const [enabled] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [mode, setMode] = useState('') // '', 'link', 'card', 'down'
  const [visible, setVisible] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 260, damping: 22, mass: 0.6 })
  const ry = useSpring(y, { stiffness: 260, damping: 22, mass: 0.6 })

  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.add('fun-cursor')
    let lx = 0, ly = 0, n = 0

    const move = e => {
      x.set(e.clientX); y.set(e.clientY); setVisible(true)
      const dx = e.clientX - lx, dy = e.clientY - ly
      if (dx * dx + dy * dy > 1400) {
        lx = e.clientX; ly = e.clientY
        spawn(e.clientX, e.clientY, TRAIL[n++ % TRAIL.length], 'cur-trail', {
          '--r': `${(Math.random() * 60 - 30) | 0}deg`,
        })
      }
      const t = e.target.closest?.('a, button, .filter')
      setMode(m => (m === 'down' ? m : t ? 'link' : e.target.closest?.('.spot') ? 'card' : ''))
    }
    const down = e => {
      setMode('down')
      BURST.forEach((ch, i) => {
        const a = (i / BURST.length) * Math.PI * 2 + Math.random() * 0.4
        const d = 34 + Math.random() * 26
        spawn(e.clientX, e.clientY, ch, 'cur-burst', {
          '--dx': `${Math.cos(a) * d}px`, '--dy': `${Math.sin(a) * d}px`,
          '--r': `${(Math.random() * 120 - 60) | 0}deg`,
        })
      })
    }
    const up = () => setMode('')
    const leave = () => setVisible(false)

    window.addEventListener('mousemove', move, { passive: true })
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)
    document.addEventListener('mouseleave', leave)
    return () => {
      document.documentElement.classList.remove('fun-cursor')
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
      document.removeEventListener('mouseleave', leave)
    }
  }, [enabled, x, y])

  if (!enabled) return null
  return (
    <div className={`cur ${mode} ${visible ? 'on' : ''}`} aria-hidden="true">
      <motion.div className="cur-ring" style={{ x: rx, y: ry }}><span /></motion.div>
      <motion.div className="cur-dot" style={{ x, y }}><span /></motion.div>
    </div>
  )
}
