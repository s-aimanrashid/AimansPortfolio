import KawaiiText from './ui/KawaiiText'
import { useState } from 'react'
import { projects, filters } from '../data'
import Chips from './Chips'
import { spotlight } from './ui/Spotlight'

function Point({ p }) {
  if (typeof p === 'string') return <li>{p}</li>
  return <li><b>{p.label}</b> {p.text}</li>
}

function ProjectCard({ project, hidden }) {
  const [open, setOpen] = useState(false)
  const cls = ['card', 'spot', 'reveal', project.wide && 'wide', hidden && 'hide'].filter(Boolean).join(' ')

  return (
    <article className={cls} onMouseMove={spotlight}>
      <div className="kind">{project.kind}</div>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>

      {project.columns && (
        <div className="cols">
          {project.columns.map(col => (
            <div key={col.heading}>
              <h4>{col.heading}</h4>
              <ul>{col.points.map(p => <Point key={p} p={p} />)}</ul>
            </div>
          ))}
        </div>
      )}

      {project.points && <ul>{project.points.map((p, i) => <Point key={i} p={p} />)}</ul>}

      {project.more && (
        <>
          {open && <ul style={{ marginTop: 8 }}>{project.more.map((p, i) => <Point key={i} p={p} />)}</ul>}
          <button className="more" onClick={() => setOpen(o => !o)}>
            {open ? 'Show less −' : 'Show more +'}
          </button>
        </>
      )}

      <Chips items={project.tech} />
    </article>
  )
}

export default function Projects() {
  const [active, setActive] = useState('all')

  return (
    <section id="work">
      <div className="wrap">
        <div className="eyebrow reveal">selected work</div>
        <KawaiiText as="h2" className="sec-title" inView stagger={0.018}>{"Things I've built"}</KawaiiText>
        <p className="sec-sub reveal">
          Production work from my job, plus my own projects. Client code is private, so these are write-ups of what I built.
        </p>

        <div className="filters reveal">
          {filters.map(f => (
            <button
              key={f.id}
              className={`filter${active === f.id ? ' active' : ''}`}
              onClick={() => setActive(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid">
          {projects.map(p => (
            <ProjectCard key={p.title} project={p} hidden={active !== 'all' && p.category !== active} />
          ))}
        </div>
      </div>
    </section>
  )
}
