import KawaiiText from './ui/KawaiiText'
import { spotlight } from './ui/Spotlight'
import { education, awards, certifications } from '../data'

function Row({ item }) {
  return (
    <div className="row">
      <div><b>{item.title}</b><small>{item.place}</small></div>
      {item.meta && (
        <div className="r">
          {item.meta.map(m => <span key={m} className={/gold|1st/i.test(m) ? 'pill gold' : 'pill'}>{/gold|1st/i.test(m) && '🥇 '}{m}</span>)}
        </div>
      )}
    </div>
  )
}

export default function Education() {
  return (
    <section id="education">
      <div className="wrap">
        <div className="eyebrow reveal">background</div>
        <KawaiiText as="h2" className="sec-title" inView stagger={0.018}>{'Education & recognition'}</KawaiiText>
        <div className="two" style={{ marginTop: 40 }}>
          <div className="list-card spot reveal" onMouseMove={spotlight}>
            <h3><span className="h-ico" aria-hidden="true">🎓</span>Education</h3>
            {education.map(e => <Row key={e.title} item={e} />)}
            <h3 style={{ marginTop: 30 }}><span className="h-ico" aria-hidden="true">🏆</span>Awards</h3>
            {awards.map(a => <Row key={a.title} item={a} />)}
          </div>
          <div className="list-card spot reveal" onMouseMove={spotlight}>
            <h3><span className="h-ico" aria-hidden="true">📜</span>Certifications</h3>
            {certifications.map(c => <Row key={c.title} item={c} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
