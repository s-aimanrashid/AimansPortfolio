import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { profile, stats, RESUME_URL } from '../data'
import KawaiiText from './ui/KawaiiText'
import WordRotate from './ui/WordRotate'
import Marquee from './ui/Marquee'
import Floaties from './ui/Floaties'
import { spotlight } from './ui/Spotlight'

function CountUp({ value, suffix = '' }) {
  const ref = useRef(null)
  const [n, setN] = useState(value)

  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      let start
      const step = ts => {
        start ??= ts
        const p = Math.min((ts - start) / 1200, 1)
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))))
        if (p < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    }, { threshold: 0.6 })
    io.observe(el)
    return () => io.disconnect()
  }, [value])

  return <b ref={ref}>{n.toLocaleString('en-US')}{suffix}</b>
}

const headline = [
  { text: 'I build ' },
  { text: 'banking', em: true },
  { text: ' & ' },
  { text: 'e‑commerce', em: true },
  { text: ' software people can trust.' },
]

const stack = ['React.js', 'Next.js', 'TypeScript', 'Java', 'Spring Boot', 'PostgreSQL', 'Redux Toolkit', 'Tailwind CSS', 'Material UI', 'Figma', 'CI/CD']

function Rise({ delay, children, className }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 18, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="hero-bg" aria-hidden="true"><span className="blob b1" /><span className="blob b2" /><span className="blob b3" /></div>
      <Floaties />
      <div className="wrap hero-inner">
        <Rise delay={0.05}>
          <div className="tag"><span className="dot" /> Open to remote &amp; on‑site roles</div>
        </Rise>
        <KawaiiText as="h1" delay={0.2}>{headline}</KawaiiText>
        <Rise delay={1.1} className="lead">
          <span className="nowrap-line">Hi, I'm {profile.name} ✿ a software engineer building with{' '}
          <WordRotate words={['React.js', 'Next.js', 'TypeScript', 'Spring Boot', 'PostgreSQL']} /></span>
          <br />I build payment flows, admin portals and bilingual experiences that hold up under real users and real data.
        </Rise>
        <Rise delay={1.3} className="btns">
          <a className="btn primary shine" href="#work">See my work <span className="btn-ico">↓</span></a>
          <a className="btn" href={RESUME_URL} target="_blank" rel="noopener">Download CV</a>
          <a className="btn" href={profile.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
        </Rise>
        <Rise delay={1.5} className="stats">
          {stats.map(s => (
            <div className="stat spot" key={s.label} onMouseMove={spotlight}>
              {s.display ? <b className={s.gold ? 'gold-text' : undefined}>{s.display}</b> : <CountUp value={s.value} suffix={s.suffix} />}
              <span>{s.label}</span>
            </div>
          ))}
        </Rise>
      </div>
      <Rise delay={1.7}><Marquee items={stack} /></Rise>
    </header>
  )
}
