import { Link } from 'react-router-dom'
import { COMPANY } from '../data.js'

export default function Footer() {
  return (
    <footer id="contact-footer">
      <div className="wrap"><div className="flag-rule footer-rule"></div></div>
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <div className="logo">
              <div className="logo-mark"><span>USTW</span></div>
              <div className="logo-text">US TECHNOLOGY WORLD</div>
            </div>
            <p>Secure technology. Intelligent solutions. Real business outcomes.</p>
            <div className="foot-contact">
              <p>{COMPANY.address}</p>
              <a href={`tel:${COMPANY.phoneHref}`}>{COMPANY.phone}</a>
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            </div>
          </div>

          <div className="foot-cols">
            <div className="foot-col">
              <h4>Services</h4>
              <Link to="/ai-solutions">AI Solutions &amp; Automation</Link>
              <Link to="/services#sys-02">Cloud Solutions &amp; Infrastructure</Link>
              <Link to="/services#sys-03">Cybersecurity &amp; Compliance</Link>
              <Link to="/services#sys-05">Custom Software Development</Link>
              <Link to="/services#sys-06">Mobile Application Development</Link>
              <Link to="/services#sys-09">Disaster Recovery &amp; Continuity</Link>
              <Link to="/services" className="text-link foot-view-all">View All Services &rarr;</Link>
            </div>
            <div className="foot-col">
              <h4>Industries</h4>
              <Link to="/industries#government">Government</Link>
              <Link to="/industries#banking">Financial Services</Link>
              <Link to="/industries">Healthcare</Link>
              <Link to="/industries">Retail</Link>
              <Link to="/industries">Manufacturing</Link>
              <Link to="/industries" className="text-link foot-view-all">View All Industries &rarr;</Link>
            </div>
            <div className="foot-col">
              <h4>Company</h4>
              <Link to="/about">About</Link>
              <Link to="/services">Services</Link>
              <Link to="/contact">Contact</Link>
            </div>
            <div className="foot-col">
              <h4>Legal</h4>
              <Link to="/legal/privacy">Privacy</Link>
              <Link to="/legal/terms">Terms</Link>
              <Link to="/legal/accessibility">Accessibility</Link>
            </div>
          </div>
        </div>

        <div className="foot-bottom">
          <span>&copy; {new Date().getFullYear()} US TECHNOLOGY WORLD. ALL RIGHTS RESERVED.</span>
          <span>INNOVATE // INTEGRATE // ELEVATE</span>
        </div>
      </div>
    </footer>
  )
}
