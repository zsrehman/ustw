import { useParams, Link } from 'react-router-dom'
import { COMPANY } from '../data.js'

const PAGES = {
  privacy: {
    title: "Privacy Policy",
    body: `This page is a placeholder. Replace it with your actual privacy policy before launch,
covering what information US Technology World collects, how it's used, how it's stored, and how
visitors and clients can request access to or deletion of their data. If you collect data through
the contact form or any analytics tooling, that should be disclosed here.`,
  },
  terms: {
    title: "Terms of Service",
    body: `This page is a placeholder. Replace it with your actual terms of service, covering the
terms under which visitors may use this website and under which clients engage US Technology
World for services.`,
  },
  accessibility: {
    title: "Accessibility Statement",
    body: `US Technology World is committed to making this website usable for all visitors. This
page is a placeholder — replace it with your organization's actual accessibility commitments,
standards followed (e.g. WCAG 2.1 AA), and contact information for reporting accessibility
issues.`,
  },
}

export default function Legal() {
  const { slug } = useParams()
  const page = PAGES[slug] || { title: "Not Found", body: "This page could not be found." }

  return (
    <header className="page-hero">
      <div className="wrap">
        <div className="eyebrow"><span className="dot"></span> LEGAL</div>
        <h1 className="page-h1">{page.title}</h1>
        <p className="lead" style={{ maxWidth: 640, whiteSpace: "pre-line" }}>{page.body}</p>
        <p className="lead" style={{ maxWidth: 640 }}>
          Questions? Contact us at <a className="text-link" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
        </p>
        <Link to="/" className="btn btn-ghost" style={{ marginTop: 8 }}>Back to Home</Link>
      </div>
    </header>
  )
}
