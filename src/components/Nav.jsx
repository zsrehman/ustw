import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/ai-solutions", label: "AI Solutions" },
  { to: "/industries", label: "Industries" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    function onKeyDown(e) {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open])

  return (
    <nav className="nav">
      <div className="wrap nav-inner">
        <NavLink to="/" className="logo" onClick={() => setOpen(false)}>
          <div className="logo-mark"><span>USTW</span></div>
          <div className="logo-text">
            US TECHNOLOGY WORLD
            <small>SECURE &middot; INTELLIGENT &middot; RESILIENT</small>
          </div>
        </NavLink>

        <div className="nav-links">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) => isActive ? "active" : ""}
              end={l.to === "/"}
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <NavLink to="/contact" className="btn btn-primary nav-cta">Let's Build What's Next</NavLink>

        <button
          className="nav-burger"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span></span><span></span><span></span>
        </button>
      </div>

      {open && (
        <div className="nav-mobile">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)}>{l.label}</NavLink>
          ))}
          <NavLink to="/contact" className="btn btn-primary" onClick={() => setOpen(false)}>
            Let's Build What's Next
          </NavLink>
        </div>
      )}
    </nav>
  )
}
