import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta.js'
import { FEATURED_INDUSTRIES, OTHER_INDUSTRIES } from '../data.js'

export default function Industries() {
  usePageMeta(
    "Technology Solutions by Industry | US Technology World",
    "Technology built for government, banking and financial services, healthcare, and other regulated, mission-critical sectors."
  )
  return (
    <>
      <header className="page-hero">
        <div className="wrap">
          <div className="eyebrow"><span className="dot"></span> ELEVEN SECTORS, TWO CORE FOCUS AREAS</div>
          <h1 className="page-h1">Industries We Support</h1>
          <p className="lead" style={{ maxWidth: 640 }}>
            Our services are shaped by the compliance, security, and reliability standards of the
            sectors we work in &mdash; with particular depth in government and financial services.
          </p>
        </div>
      </header>

      <section>
        <div className="wrap">
          <div className="featured-industry-grid">
            {FEATURED_INDUSTRIES.map((ind) => (
              <div className={`featured-industry featured-${ind.id}`} id={ind.id} key={ind.id}>
                <span className="section-eyebrow">{ind.eyebrow}</span>
                <h3>{ind.title}</h3>
                <p>{ind.copy}</p>
                <Link to={`/contact?topic=${encodeURIComponent(ind.topic)}`} className="text-link">
                  {ind.cta} &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-alt">
        <div className="wrap">
          <div className="section-head fade-up">
            <span className="section-eyebrow">Additional Focus Areas</span>
            <h2>Also supporting these sectors.</h2>
          </div>
          <div className="badge-grid fade-up">
            {OTHER_INDUSTRIES.map((ind) => (
              <div className="badge" key={ind}><span className="tick"></span>{ind}</div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="cta-band fade-up">
            <div>
              <h3>Don't see your industry?</h3>
              <p className="cta-lead">Tell us about your organization &mdash; most of what we build transfers across sectors.</p>
            </div>
            <Link to="/contact" className="btn btn-primary">Start a Conversation</Link>
          </div>
        </div>
      </section>
    </>
  )
}
