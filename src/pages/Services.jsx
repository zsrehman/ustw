import { Link } from 'react-router-dom'
import CapabilityChain from '../components/CapabilityChain.jsx'
import usePageMeta from '../hooks/usePageMeta.js'
import { CAPABILITIES, FEATURED_INDUSTRIES, OTHER_INDUSTRIES } from '../data.js'

const ASSURANCE = ["Secure by Design", "Scalable Architecture", "Vendor Neutral", "Built for Business Continuity"]

export default function Services() {
  usePageMeta(
    "IT Services & Technology Solutions | US Technology World",
    "US Technology World provides AI solutions, cloud infrastructure, cybersecurity, custom software development, network solutions, disaster recovery and technology consulting for government, financial services and enterprise organizations."
  )

  return (
    <>
      <header className="page-hero">
        <div className="wrap page-hero-inner">
          <div>
            <div className="eyebrow"><span className="dot"></span> SYS-01 &ndash; SYS-12</div>
            <h1 className="page-h1">Services &amp; Capabilities</h1>
            <p className="lead" style={{ maxWidth: 560 }}>
              Twelve technology disciplines, delivered as one coordinated practice &mdash; from strategy
              and security to the software and infrastructure that keep it running.
            </p>
            <div className="trust-line">
              AI-ENABLED &middot; SECURE BY DESIGN &middot; CLOUD READY &middot; BUILT FOR SCALE
            </div>
          </div>
          <CapabilityChain />
        </div>
      </header>

      <section style={{ paddingBottom: 32 }}>
        <div className="wrap">
          <div className="section-head fade-up" style={{ marginBottom: 0 }}>
            <span className="section-eyebrow">Our Capabilities</span>
            <h2>Technology built around your organization.</h2>
            <p>From AI and software engineering to secure infrastructure and business continuity, our
              capabilities can be engaged individually or delivered as one integrated technology practice.</p>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="cap-grid cap-grid-detailed">
          {CAPABILITIES.map((c) => (
            <Link
              to={`/contact?topic=${encodeURIComponent(c.name)}`}
              id={c.id.toLowerCase()}
              className={`cap-card cap-card-lg${c.id === "SYS-01" ? " cap-card-ai" : ""}`}
              key={c.id}
            >
              <div className="cap-top">
                <span className="cap-id">{c.id}</span>
                <span className="cap-icon"></span>
              </div>
              {c.id === "SYS-01" && <span className="ai-core-badge">AI Core Capability</span>}
              <div className="cap-name-row">
                <h3 className="cap-name">{c.name}</h3>
                <span className="cap-arrow">&rarr;</span>
              </div>
              <div className="cap-desc">{c.long}</div>
            </Link>
          ))}
        </div>
      </section>

      <div className="assurance-strip">
        <div className="wrap assurance-row">
          {ASSURANCE.map((a) => (
            <div className="assurance-item" key={a}><span className="dot"></span>{a}</div>
          ))}
        </div>
      </div>

      <section className="section-alt" id="industries">
        <div className="wrap">
          <div className="section-head fade-up">
            <span className="section-eyebrow">Industries We Support</span>
            <h2>Built for organizations that can't afford downtime.</h2>
            <p>Our services are shaped by the compliance, security, and reliability standards of the
              sectors we serve.</p>
          </div>

          <div className="featured-industry-grid fade-up">
            {FEATURED_INDUSTRIES.map((ind) => (
              <div className={`featured-industry featured-${ind.id}`} key={ind.id}>
                <span className="section-eyebrow">{ind.eyebrow}</span>
                <h3>{ind.title}</h3>
                <p>{ind.copy}</p>
                <Link to={`/contact?topic=${encodeURIComponent(ind.topic)}`} className="text-link">
                  {ind.cta} &rarr;
                </Link>
              </div>
            ))}
          </div>

          <div className="badge-grid fade-up" style={{ marginTop: 24 }}>
            {OTHER_INDUSTRIES.map((ind) => (
              <Link to="/industries" className="badge" key={ind}><span className="tick"></span>{ind}</Link>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="cta-band fade-up">
            <div>
              <h3>Not sure where to start?</h3>
              <p className="cta-lead">Tell us the problem. We'll identify the right technology, architecture, and capabilities to solve it.</p>
            </div>
            <Link to="/contact" className="btn btn-primary">Discuss Your Requirements &rarr;</Link>
          </div>
        </div>
      </section>
    </>
  )
}
