import { skills } from '../data'
import Chips from './Chips'

export default function Skills() {
  return (
    <section id="skills" className="alt">
      <div className="wrap">
        <div className="eyebrow reveal">toolkit</div>
        <h2 className="sec-title reveal">Skills &amp; tools</h2>
        <p className="sec-sub reveal">What I use every day, and what I reach for when a project needs it.</p>
        <div className="skills">
          {skills.map(s => (
            <div className="skill-box reveal" key={s.group}>
              <h3>{s.group}</h3>
              <Chips items={s.items} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
