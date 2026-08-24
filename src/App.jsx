import { HashRouter, Routes, Route } from 'react-router-dom'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import Home from './pages/Home.jsx'
import Services from './pages/Services.jsx'
import AiSolutions from './pages/AiSolutions.jsx'
import Industries from './pages/Industries.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Legal from './pages/Legal.jsx'
import NotFound from './pages/NotFound.jsx'

// HashRouter is used deliberately: it works on any static host (S3, GitHub
// Pages, a plain Apache/Nginx box) with zero server-side rewrite rules,
// which matches the "single deployment, no backend" requirement.
export default function App() {
  return (
    <HashRouter>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <ScrollToTop />
      <Nav />
      <main id="main-content" tabIndex="-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/ai-solutions" element={<AiSolutions />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/legal/:slug" element={<Legal />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </HashRouter>
  )
}
