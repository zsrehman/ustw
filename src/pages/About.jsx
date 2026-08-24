import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta.js'
import { OPERATING_PRINCIPLES } from '../data.js'

export default function About() {
  usePageMeta(
    "About US Technology World | Technology Consulting Company",
    "US Technology World is a US-based technology services and consulting company helping organizations modernize technology, strengthen security, and adopt AI."
  )
  return (
    <>
      <header className="page-hero">
        <div className="wrap">
          <div className="eyebrow"><span className="dot"></span> COMPANY POSITIONING</div>
          <h1 className="page-h1">A technology partner built around outcomes.</h1>
          <p className="lead" style={{ maxWidth: 640 }}>
            US Technology World is a US-based technology services and consulting company helping
            organizations modernize their technology, improve security, increase resilience,
            automate operations, and adopt AI.
          </p>
        </div>
      </header>

      <section>
        <div className="wrap about-grid">
          <div className="about-copy fade-up">
            <p>Our experienced technology professionals design, implement, secure, and support
              intelligent digital solutions that improve performance, reliability, security, and
              business continuity. From AI-enabled applications and cloud platforms to
              cybersecurity, software development, infrastructure, and disaster recovery,
              <b> we deliver solutions designed around real business outcomes</b> &mdash; not
              technology for technology's sake.</p>
            <p>Our mission is simple: <b>make technology secure, reliable, scalable, and easier
              for our clients to use.</b></p>
            <p>We work across twelve core technology capabilities, treating AI as a strategic
              layer that runs through the rest of our work rather than a standalone offering.
              That approach is reflected in how we scope every engagement: starting from the
              business outcome our client needs, then assembling the right combination of our
              capabilities to get there.</p>
          </div>
          <div className="stat-panel fade-up">
            <div className="section-eyebrow" style={{ marginBottom: 16 }}>Our Operating Model</div>
            <div className="stat-row">
              <div className="stat"><div className="n">12</div><div className="l">Technology Capabilities</div></div>
              <div className="stat"><div className="n txt">Multi&#8209;Sector</div><div className="l">Technology Focus</div></div>
              <div className="stat"><div className="n txt">End&#8209;to&#8209;End</div><div className="l">Technology Services</div></div>
              <div className="stat"><div className="n">US</div><div className="l">U.S.-Based Company</div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-alt">
        <div className="wrap">
          <div className="section-head fade-up">
            <span className="section-eyebrow">How We Work</span>
            <h2>Technology decisions grounded in business outcomes.</h2>
          </div>
          <div className="process-rail process-rail-4 fade-up">
            {OPERATING_PRINCIPLES.map((p) => (
              <div className="process-step" key={p.id}>
                <span className="process-node" aria-hidden="true"></span>
                <span className="process-id">{p.id}</span>
                <h3 className="process-name">{p.name}</h3>
                <span className="process-desc">{p.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="cta-band fade-up">
            <div>
              <h3>Let's Build What's Next.</h3>
              <p className="cta-lead">Tell us what you're trying to solve. We'll help determine the right technology approach.</p>
            </div>
            <Link to="/contact" className="btn btn-primary">Start a Conversation</Link>
          </div>
        </div>
      </section>
    </>
  )
}
