import { motion, useReducedMotion } from 'motion/react'

// Bouncy, squashy per-letter text, in the spirit of 21st.dev "Squash Text"
// and Motion Primitives "Text Effect". Letters pop in with a spring and
// wobble when hovered. Pass a string, or segments like
// [{ text: 'I build ' }, { text: 'banking', em: true }].
const letter = {
  hidden: { y: '0.6em', scaleY: 0.35, scaleX: 1.25, opacity: 0 },
  show: {
    y: 0, scaleY: 1, scaleX: 1, opacity: 1,
    transition: { type: 'spring', stiffness: 520, damping: 14, mass: 0.6 },
  },
}

export default function KawaiiText({ as = 'h1', children, className, stagger = 0.025, delay = 0, inView = false }) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  const segments = typeof children === 'string' ? [{ text: children }] : children

  // Keep each word on one line by wrapping its letters in a nowrap span.
  let i = 0
  const words = []
  segments.forEach((seg, s) => {
    seg.text.split(/(\s+)/).forEach((word, w) => {
      if (!word) return
      if (/^\s+$/.test(word)) { words.push(' '); return }
      const letters = [...word].map(ch => (
        <motion.span
          key={i++}
          className="kw-letter"
          variants={reduce ? undefined : letter}
          whileHover={reduce ? undefined : { y: -6, rotate: -6, scale: 1.12, transition: { type: 'spring', stiffness: 600, damping: 8 } }}
        >
          {ch}
        </motion.span>
      ))
      const Wrap = seg.em ? 'em' : 'span'
      words.push(<Wrap key={`${s}-${w}`} className="kw-word">{letters}</Wrap>)
    })
  })

  const trigger = inView
    ? { whileInView: 'show', viewport: { once: true, amount: 'some' } }
    : { animate: 'show' }

  return (
    <Tag
      className={['kw', className].filter(Boolean).join(' ')}
      initial={reduce ? false : 'hidden'}
      {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      aria-label={segments.map(s => s.text).join('')}
    >
      <span aria-hidden="true">{words}</span>
    </Tag>
  )
}
