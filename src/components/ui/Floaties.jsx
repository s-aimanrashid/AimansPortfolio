import { motion, useReducedMotion } from 'motion/react'

// Little floating stickers behind the hero for a soft, playful feel.
const bits = [
  { ch: '✦', x: '8%', y: '18%', s: 22, d: 0 },
  { ch: '✧', x: '88%', y: '14%', s: 26, d: 0.6 },
  { ch: '✦ ', x: '80%', y: '70%', s: 24, d: 1.2 },
  { ch: '✧', x: '14%', y: '78%', s: 18, d: 0.3 },
  { ch: '·✦', x: '62%', y: '8%', s: 16, d: 0.9 },
  { ch: '✧ ', x: '93%', y: '44%', s: 15, d: 1.5 },
]

export default function Floaties() {
  const reduce = useReducedMotion()
  return (
    <div className="floaties" aria-hidden="true">
      {bits.map(b => (
        <motion.span
          key={b.ch}
          style={{ left: b.x, top: b.y, fontSize: b.s }}
          initial={{ opacity: 0, scale: 0 }}
          animate={reduce ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1, y: [0, -14, 0], rotate: [0, 8, -6, 0] }}
          transition={{
            opacity: { delay: 0.8 + b.d * 0.4 }, scale: { delay: 0.8 + b.d * 0.4, type: 'spring' },
            y: { duration: 4 + b.d, repeat: Infinity, ease: 'easeInOut', delay: b.d },
            rotate: { duration: 6 + b.d, repeat: Infinity, ease: 'easeInOut', delay: b.d },
          }}
        >
          {b.ch}
        </motion.span>
      ))}
    </div>
  )
}
