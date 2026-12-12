import KawaiiText from './ui/KawaiiText'
import { skills } from '../data'
import Chips from './Chips'
import { spotlight } from './ui/Spotlight'

const icons = {
  Frontend: '</>',
  Backend: '{ }',
  'State & data': '⚡',
  'UI libraries': '◧',
  'Design & workflow': '✎',
  'Also familiar': '✦',
}

export default function Skills() {
  return (
    <section id="skills" className="alt">
      <div className="wrap">
        <div className="eyebrow reveal">toolkit</div>
        <KawaiiText as="h2" className="sec-title" inView stagger={0.018}>{'Skills & tools'}</KawaiiText>
        <p className="sec-sub reveal">What I use every day, and what I reach for when a project needs it.</p>
        <div className="skills">
          {skills.map(s => (
            <div className="skill-box spot reveal" key={s.group} onMouseMove={spotlight}>
              <div className="skill-head"><span className="skill-ico" aria-hidden="true">{icons[s.group] ?? '✦'}</span><h3>{s.group}</h3></div>
              <Chips items={s.items} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
