import KawaiiText from './ui/KawaiiText'
import { spotlight } from './ui/Spotlight'
import { education, awards, certifications } from '../data'

function Row({ item }) {
  return (
    <div className="row">
      <div>
        <b>{item.title}</b>
        <small>
          {item.place}
          {item.url && <> · <a className="cred" href={item.url} target="_blank" rel="noopener">Show credential ↗</a></>}
        </small>
      </div>
      {item.meta && (
        <div className="r">
          {item.meta.map(m => <span key={m} className={/gold|1st/i.test(m) ? 'pill gold' : 'pill'}>{/gold|1st/i.test(m) && '★ '}{m}</span>)}
        </div>
      )}
    </div>
  )
}

const Icon = ({ children }) => (
  <span className="h-ico" aria-hidden="true">
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{children}</svg>
  </span>
)
const Cap = () => <Icon><path d="M2 9l10-5 10 5-10 5L2 9z" /><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" /><path d="M22 9v5" /></Icon>
const Trophy = () => <Icon><path d="M8 4h8v5a4 4 0 0 1-8 0V4z" /><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4" /><path d="M12 13v4M9 20h6M10 17h4" /></Icon>
const Cert = () => <Icon><rect x="4" y="3" width="16" height="13" rx="2" /><path d="M8 7h8M8 10.5h5" /><circle cx="15.5" cy="17" r="2.5" /><path d="M14 19l-1 3 2.5-1 2.5 1-1-3" /></Icon>

export default function Education() {
  return (
    <section id="education">
      <div className="wrap">
        <div className="eyebrow reveal">background</div>
        <KawaiiText as="h2" className="sec-title" inView stagger={0.018}>{'Education & recognition'}</KawaiiText>
        <div className="two" style={{ marginTop: 40 }}>
          <div className="list-card spot reveal" onMouseMove={spotlight}>
            <h3><Cap />Education</h3>
            {education.map(e => <Row key={e.title} item={e} />)}
            <h3 style={{ marginTop: 30 }}><Trophy />Awards</h3>
            {awards.map(a => <Row key={a.title} item={a} />)}
          </div>
          <div className="list-card spot reveal" onMouseMove={spotlight}>
            <h3><Cert />Certifications</h3>
            {certifications.map(c => <Row key={c.title} item={c} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
