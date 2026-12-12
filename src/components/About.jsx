import KawaiiText from './ui/KawaiiText'
import { facts } from '../data'
import { spotlight } from './ui/Spotlight'

export default function About() {
  return (
    <section id="about">
      <div className="wrap about-grid">
        <div className="reveal">
          <div className="eyebrow">about me</div>
          <KawaiiText as="h2" className="sec-title" inView stagger={0.018}>Clean components, careful flows.</KawaiiText>
          <p>
            I'm a <strong>software engineer</strong> who works across React on the frontend and Java Spring Boot with PostgreSQL on the backend. Since December 2024 I've worked at{' '}
            <strong>CloudAsset</strong> on products for <strong>a commercial bank</strong> and <strong>an e‑commerce platform</strong>,{' '}
            covering internet banking, admin portals, wishlists, wallets and refunds.
          </p>
          <p>
            I like work where the details matter: a payment that has to add up, a fallback so a screen never goes
            blank, a layout that matches the design at every breakpoint. I work closely with design, backend and QA,
            and I pick up new tools quickly. I taught myself PrimeReact and Ant Design on the job when the project
            needed them.
          </p>
          <p>
            As a <strong>freelancer</strong>, I built two full React.js applications for a <strong>UAE-based client</strong>:
            a case management dashboard with separate client and admin panels. I connected real-time APIs so data
            updates live, followed accessibility standards and tested across browsers, and delivered on time while
            working with the client remotely.
          </p>
          <p>
            Before that, I did internships in <strong>web development</strong> and <strong>UI/UX design</strong>.
          </p>
        </div>
        <ul className="facts spot reveal" onMouseMove={spotlight}>
          <li className="facts-title"><span>✿ Quick facts</span></li>
          {facts.map(([k, v]) => (
            <li key={k}><span>{k}</span><span>{v}</span></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
