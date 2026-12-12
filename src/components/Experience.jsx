import KawaiiText from './ui/KawaiiText'
import { experience } from '../data'
import Chips from './Chips'
import { spotlight } from './ui/Spotlight'

export default function Experience() {
  return (
    <section id="experience" className="alt">
      <div className="wrap">
        <div className="eyebrow reveal">experience</div>
        <KawaiiText as="h2" className="sec-title" inView stagger={0.018}>{"Where I've worked"}</KawaiiText>
        <p className="sec-sub reveal">From design internships to production banking software.</p>

        <div className="timeline">
          {experience.map(job => (
            <div className="job reveal" key={job.title + job.company}>
              <div className="job-card spot" onMouseMove={spotlight}>
              <div className="job-head">
                <h3>{job.title} <span className="co">@ {job.company}</span></h3>
                <span className="when">{job.when}</span>
              </div>
              {job.summary && <p>{job.summary}</p>}
              <ul>{job.points.map(p => <li key={p}>{p}</li>)}</ul>
              <Chips items={job.tech} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
