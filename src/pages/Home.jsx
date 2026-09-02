import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta.js'
import HeroBanner from '../components/HeroBanner.jsx'
import NetworkDiagram from '../components/NetworkDiagram.jsx'
import { ShieldIcon, CloudIcon, CodeIcon, SparkleIcon, ScaleUpIcon } from '../components/Icons.jsx'
import { CAPABILITIES, AI_CATEGORIES, FEATURED_INDUSTRIES, PROCESS_STEPS, HERO_TRUST_BADGES, HERO_QUICK_CAPS } from '../data.js'

const HERO_ICONS = { shield: ShieldIcon, cloud: CloudIcon, code: CodeIcon, sparkle: SparkleIcon, scaleUp: ScaleUpIcon }

export default function Home() {
  usePageMeta(
    "AI, Cloud & Cybersecurity Solutions | US Technology World",
    "US Technology World delivers AI, cloud, cybersecurity, software development, networking, disaster recovery, and technology consulting solutions."
  )
  const preview = CAPABILITIES.slice(0, 6)

  return (
    <>
      <header className="hero" id="top">
        <div className="wrap">
          <div className="fade-up">
            <HeroBanner />
          </div>

          <div className="hero-content fade-up">
            <div className="eyebrow" style={{ justifyContent: "center" }}>
              <span className="dot"></span> US-BASED &middot; SYSTEMS OPERATIONAL
            </div>
            <h1>
              Secure Technology.<br />
              <span className="accent">Intelligent Solutions.</span><br />
              <span className="accent2">Real Business Outcomes.</span>
            </h1>
            <p className="lead">
              US Technology World helps organizations modernize technology, strengthen security,
              improve resilience, automate operations, and adopt AI &mdash; with solutions
              designed around business outcomes, not technology for technology's sake.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">Let's Build What's Next</Link>
              <Link to="/services" className="btn btn-ghost">Explore Solutions</Link>
            </div>
          </div>

          <div className="hero-badges fade-up">
            {HERO_TRUST_BADGES.map((b) => {
              const Icon = HERO_ICONS[b.icon]
              return (
                <div className="hero-badge" key={b.label}>
                  <Icon className="hero-badge-icon" aria-hidden="true" />
                  <span>{b.label}</span>
                </div>
              )
            })}
          </div>

          <div className="hero-quickcaps fade-up">
            {HERO_QUICK_CAPS.map((c) => {
              const Icon = HERO_ICONS[c.icon]
              return (
                <Link to={c.to} className={`hero-qc hero-qc-${c.accent}`} key={c.title}>
                  <div className="hero-qc-icon"><Icon aria-hidden="true" /></div>
                  <div className="hero-qc-body">
                    <div className="hero-qc-title">{c.title}</div>
                    <div className="hero-qc-desc">{c.desc}</div>
                  </div>
                  <span className="cap-arrow" style={{ opacity: 1, transform: "none" }}>&rarr;</span>
                </Link>
              )
            })}
          </div>
        </div>
      </header>

      <section id="about">
        <div className="wrap about-grid">
          <div className="fade-up">
            <span className="section-eyebrow">Company Positioning</span>
            <h2 style={{ marginBottom: 24 }}>A technology partner built around outcomes.</h2>
            <div className="about-copy">
              <p>US Technology World is a <b>US-based technology services and consulting company</b> helping
                organizations modernize systems, strengthen security, improve resilience, automate
                operations, and adopt AI.</p>
              <p>We bring AI, cloud, cybersecurity, software engineering, networking, infrastructure,
                and recovery together as <b>one coordinated technology practice</b>.</p>
              <p style={{ fontFamily: "'Space Grotesk'", fontWeight: 600, fontSize: 18, color: "var(--white)" }}>
                Technology should solve business problems &mdash; not create new complexity.
              </p>
            </div>
            <Link to="/about" className="text-link">More about US Technology World &rarr;</Link>
          </div>
          <div className="stat-panel fade-up">
            <div className="stat-row">
              <div className="stat"><div className="n">12</div><div className="l">Technology Capabilities</div></div>
              <div className="stat"><div className="n txt">Multi&#8209;Sector</div><div className="l">Technology Focus</div></div>
              <div className="stat"><div className="n txt">End&#8209;to&#8209;End</div><div className="l">Technology Services</div></div>
              <div className="stat"><div className="n">US</div><div className="l">U.S.-Based Company</div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-ai" id="ai">
        <div className="ai-net-accent" aria-hidden="true"><NetworkDiagram /></div>
        <div className="wrap ai-grid">
          <div className="fade-up">
            <span className="section-eyebrow accent-cyan">AI-Enabled Transformation</span>
            <h2>AI Should Connect to Your Business &mdash; Not Sit Beside It.</h2>
            <p style={{ marginBottom: 32 }}>
              We treat AI as a strategic layer across everything we build, not a separate add-on
              service &mdash; grounded in your own data, integrated with your existing systems, and
              built to hold up in production.
            </p>
            <Link to="/ai-solutions" className="btn btn-ghost btn-cyan">Explore AI Solutions</Link>
          </div>
          <div className="ai-cat-grid fade-up">
            {AI_CATEGORIES.map((cat) => (
              <div className="ai-cat" key={cat.name}>
                <div className="ai-cat-name">{cat.name}</div>
                <div className="ai-cat-items">
                  {cat.items.map((item) => (
                    <div key={item.name}>
                      <h3 className="ai-cat-item-name">{item.name}</h3>
                      <div className="ai-cat-item-desc">{item.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-alt" id="capabilities-preview">
        <div className="wrap">
          <div className="section-head fade-up">
            <span className="section-eyebrow">Core Technology Capabilities</span>
            <h2>Twelve capabilities. One integrated technology partner.</h2>
            <p>Each capability operates as its own discipline &mdash; and connects into a single, coordinated
              technology practice.</p>
          </div>
        </div>
        <div className="cap-grid">
          {preview.map((c) => (
            <Link to={`/services#${c.id.toLowerCase()}`} className="cap-card" key={c.id}>
              <div className="cap-top">
                <span className="cap-id">{c.id}</span>
                <span className="cap-icon"></span>
              </div>
              <div className="cap-name-row">
                <h3 className="cap-name">{c.name}</h3>
                <span className="cap-arrow">&rarr;</span>
              </div>
              <div className="cap-desc">{c.short}</div>
            </Link>
          ))}
        </div>
        <div className="wrap" style={{ marginTop: 40 }}>
          <Link to="/services" className="btn btn-ghost">View All 12 Capabilities</Link>
        </div>
      </section>

      <section id="industries">
        <div className="flag-rule"></div>
        <div className="wrap">
          <div className="section-head fade-up">
            <span className="section-eyebrow">Industries</span>
            <h2>Technology for regulated, mission-critical sectors.</h2>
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
          <div style={{ marginTop: 28 }}>
            <Link to="/industries" className="btn btn-ghost">View All Industries</Link>
          </div>
        </div>
      </section>

      <section className="section-alt" id="process">
        <div className="wrap">
          <div className="section-head fade-up" style={{ marginBottom: 36 }}>
            <span className="section-eyebrow">How We Work</span>
            <h2>From challenge to working solution.</h2>
          </div>
          <div className="process-rail fade-up">
            {PROCESS_STEPS.map((s) => (
              <div className="process-step" key={s.id}>
                <span className="process-node" aria-hidden="true"></span>
                <span className="process-id">{s.id}</span>
                <h3 className="process-name">{s.name}</h3>
                <span className="process-desc">{s.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="cta-band fade-up">
            <div>
              <h2>Let's Build What's Next.</h2>
              <p className="cta-lead">Tell us what you're trying to solve. We'll help determine the right technology approach.</p>
              <div className="sub">TALK TO OUR TECHNOLOGY TEAM</div>
            </div>
            <Link to="/contact" className="btn btn-primary">Start a Conversation</Link>
          </div>
        </div>
      </section>
    </>
  )
}
