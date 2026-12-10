import { useEffect, useRef, useState } from 'react'
import { profile, stats, RESUME_URL } from '../data'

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

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="wrap">
        <div className="tag reveal"><span className="dot" /> {profile.role} · {profile.location}</div>
        <h1 className="reveal">I build <em>banking</em> &amp; <em>e‑commerce</em> software people can trust.</h1>
        <p className="lead reveal">
          Hi, I'm {profile.name}, a software engineer working in React.js, Next.js, TypeScript and Java Spring Boot.
          I build payment flows, admin portals and bilingual experiences that hold up under real users and real data.
        </p>
        <div className="btns reveal">
          <a className="btn primary" href="#work">See my work ↓</a>
          <a className="btn" href={RESUME_URL} target="_blank" rel="noopener">Download CV</a>
          <a className="btn" href={profile.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
        </div>
        <div className="stats reveal">
          {stats.map(s => (
            <div className="stat" key={s.label}>
              {s.display ? <b>{s.display}</b> : <CountUp value={s.value} suffix={s.suffix} />}
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </header>
  )
}
