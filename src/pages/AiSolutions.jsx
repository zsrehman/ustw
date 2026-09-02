import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta.js'
import NetworkDiagram from '../components/NetworkDiagram.jsx'
import { AI_CATEGORIES, AI_PROCESS_STEPS, AI_TRUST_PRINCIPLES } from '../data.js'

export default function AiSolutions() {
  usePageMeta(
    "Enterprise AI Solutions & Automation | US Technology World",
    "Generative AI, AI assistants, RAG knowledge assistants, workflow automation, and AI-enabled applications integrated with the systems your organization already runs."
  )
  return (
    <>
      <header className="page-hero section-ai">
        <div className="ai-net-accent" aria-hidden="true"><NetworkDiagram /></div>
        <div className="wrap">
          <div className="eyebrow accent-cyan"><span className="dot"></span> AI-ENABLED TRANSFORMATION</div>
          <h1 className="page-h1">AI Should Connect to Your Business &mdash; Not Sit Beside It.</h1>
          <p className="lead" style={{ maxWidth: 640 }}>
            We treat AI as a strategic layer across everything we build &mdash; grounded in your own
            data, integrated with the systems you already run, and built to hold up in production,
            not just a demo.
          </p>
          <Link
            to={`/contact?topic=${encodeURIComponent("AI Solutions & Automation")}`}
            className="btn btn-primary"
            style={{ marginTop: 8 }}
          >
            Discuss an AI Opportunity &rarr;
          </Link>
        </div>
      </header>

      <section>
        <div className="wrap">
          <div className="section-head fade-up">
            <span className="section-eyebrow">Where We Apply AI</span>
            <h2>Build, automate, integrate.</h2>
            <p>Three categories, nine focus areas &mdash; an architecture, not a service list.</p>
          </div>
          <div className="ai-cat-grid ai-cat-grid-page fade-up">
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

      <section className="section-alt">
        <div className="wrap">
          <div className="section-head fade-up">
            <span className="section-eyebrow">From Use Case to Production</span>
            <h2>Enterprise AI that survives contact with the real world.</h2>
          </div>
          <div className="process-rail fade-up">
            {AI_PROCESS_STEPS.map((s) => (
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
          <div className="section-head fade-up" style={{ marginBottom: 28 }}>
            <span className="section-eyebrow">Built With Control in Mind</span>
            <h2>AI engineered with control in mind.</h2>
            <p>The questions regulated and enterprise buyers ask before adopting AI &mdash; addressed
              by design, not as an afterthought.</p>
          </div>
          <div className="trust-grid fade-up">
            {AI_TRUST_PRINCIPLES.map((p) => (
              <div className="trust-item" key={p}><span className="dot"></span><span>{p}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-alt">
        <div className="wrap">
          <div className="cta-band fade-up">
            <div>
              <h3>Not sure what AI could do for your business?</h3>
              <p className="cta-lead">Tell us the workflow or system you're trying to improve. We'll tell you honestly whether AI is the right tool for it.</p>
            </div>
            <Link to={`/contact?topic=${encodeURIComponent("AI Solutions & Automation")}`} className="btn btn-primary">
              Start a Conversation
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
