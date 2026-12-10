import { profile, RESUME_URL } from '../data'

export default function Contact() {
  return (
    <>
      <section id="contact">
        <div className="wrap">
          <div className="contact reveal">
            <div className="eyebrow">let's talk</div>
            <h2>Have a software engineering role or project?</h2>
            <p>I'm open to software engineering roles across React and Java Spring Boot. The quickest way to reach me is email or LinkedIn.</p>
            <div className="btns">
              <a className="btn primary" href={`mailto:${profile.email}`}>{profile.email}</a>
              <a className="btn" href={profile.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
              <a className="btn" href={RESUME_URL} target="_blank" rel="noopener">Resume (PDF)</a>
            </div>
          </div>
        </div>
      </section>
      <footer>
        <div className="wrap">© {new Date().getFullYear()} {profile.name} · Built with React</div>
      </footer>
    </>
  )
}
