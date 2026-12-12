import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

// Cycles through words with a springy flip, like 21st.dev "Word Rotate".
export default function WordRotate({ words, interval = 2200 }) {
  const [i, setI] = useState(0)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setI(n => (n + 1) % words.length), interval)
    return () => clearInterval(t)
  }, [words.length, interval, reduce])

  return (
    <span className="rotate">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[i]}
          className="rotate-word"
          initial={{ y: '100%', opacity: 0, rotateX: -80 }}
          animate={{ y: 0, opacity: 1, rotateX: 0 }}
          exit={{ y: '-100%', opacity: 0, rotateX: 80 }}
          transition={{ type: 'spring', stiffness: 380, damping: 22 }}
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
