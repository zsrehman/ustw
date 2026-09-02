import { useState, useRef } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta.js'
import { COMPANY, FORMSPREE_ENDPOINT } from '../data.js'

// A curated, short list routes leads to the right team rather than mapping
// 1:1 to all twelve capability names — easier to triage on the receiving
// end. Links elsewhere in the site pass a topic string; if it doesn't match
// one of these exactly, the form just falls back to "General Inquiry"
// rather than breaking.
const TOPICS = [
  "General Inquiry",
  "AI Solutions & Automation",
  "Cloud Solutions & Infrastructure",
  "Cybersecurity & Compliance",
  "Software Development",
  "Government Solutions",
  "Financial Services Solutions",
  "Managed IT Support",
  "Existing Client Support",
  "Other",
]

const MIN_FILL_TIME_MS = 2500 // reject submissions faster than a human could plausibly type
const RESUBMIT_COOLDOWN_MS = 20000 // 20s between submissions from the same browser
const THROTTLE_KEY = "ustw_contact_last_submit"

export default function Contact() {
  usePageMeta(
    "Contact US Technology World | Technology Consulting",
    "Talk to US Technology World about AI, cloud, cybersecurity, software development, or any of our technology capabilities."
  )
  const [searchParams] = useSearchParams()
  const topicParam = searchParams.get("topic")
  const initialTopic = TOPICS.includes(topicParam) ? topicParam : "General Inquiry"

  const [form, setForm] = useState({ name: "", email: "", company: "", topic: initialTopic, message: "" })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState("idle") // idle | sending | sent | error | throttled
  const formRef = useRef(null)
  const honeypotRef = useRef(null)
  const nameRef = useRef(null)
  const emailRef = useRef(null)
  const messageRef = useRef(null)
  const mountedAtRef = useRef(Date.now())

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function validate() {
    const e = {}
    const name = form.name.trim()
    const message = form.message.trim()
    if (!name) e.name = "Enter your name."
    else if (name.length < 2) e.name = "Enter your full name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = "Enter a valid email address."
    if (!message) e.message = "Enter a message."
    else if (message.length < 10) e.message = "Please add a few more details so we can help."
    return e
  }

  async function handleSubmit(ev) {
    ev.preventDefault()

    // Layer 1 — honeypot: a field hidden from real users via CSS. Bots that
    // fill every input on the page will trip it. Named "_gotcha" so
    // Formspree's own spam filter also recognizes and silently drops it
    // server-side, in addition to this client-side check.
    if (honeypotRef.current && honeypotRef.current.value) return

    // Layer 2 — time trap: reject submissions that happen faster than a
    // human could plausibly read the form and type a message. Fails
    // silently (like the honeypot) rather than showing an error, since a
    // genuine bot shouldn't get feedback on what tripped the filter.
    if (Date.now() - mountedAtRef.current < MIN_FILL_TIME_MS) return

    if (status === "sending") return // guard against double submission

    // Layer 3 — resubmission cooldown: real users don't need to send more
    // than one message every 20 seconds. This one *does* get a visible
    // message, since it's as likely to be an impatient double-click as a
    // bot.
    const lastSubmit = Number(sessionStorage.getItem(THROTTLE_KEY) || 0)
    if (Date.now() - lastSubmit < RESUBMIT_COOLDOWN_MS) {
      setStatus("throttled")
      return
    }

    const e = validate()
    setErrors(e)
    if (Object.keys(e).length > 0) {
      // move focus to the first invalid field so keyboard/screen-reader
      // users land on the problem instead of the error being silent
      if (e.name) nameRef.current?.focus()
      else if (e.email) emailRef.current?.focus()
      else if (e.message) messageRef.current?.focus()
      return
    }

    setStatus("sending")
    sessionStorage.setItem(THROTTLE_KEY, String(Date.now()))

    if (FORMSPREE_ENDPOINT) {
      // Real submission path: POST the native form fields (including the
      // hidden _subject/_replyto/_gotcha fields) straight to Formspree.
      try {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: new FormData(formRef.current),
        })
        if (res.ok) {
          setStatus("sent")
        } else {
          setStatus("error")
        }
      } catch {
        setStatus("error")
      }
      return
    }

    // No Formspree endpoint configured yet (see FORMSPREE_ENDPOINT in
    // data.js): fall back to handing the message off to the visitor's
    // email client via mailto so the form still works end to end.
    const subject = encodeURIComponent(`[${form.topic}] Message from ${form.name}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company || "—"}\nTopic: ${form.topic}\n\n${form.message}`
    )
    window.location.href = `mailto:${COMPANY.email}?subject=${subject}&body=${body}`
    setStatus("sent")
  }

  return (
    <>
      <header className="page-hero">
        <div className="wrap">
          <div className="eyebrow"><span className="dot"></span> TALK TO OUR TECHNOLOGY TEAM</div>
          <h1 className="page-h1">Let's Build What's Next.</h1>
          <p className="lead" style={{ maxWidth: 640 }}>
            Tell us what you're working on. A member of our team will follow up to scope the right
            capabilities for your organization.
          </p>
        </div>
      </header>

      <section>
        <div className="wrap contact-grid">
          {status === "sent" ? (
            <div className="contact-success fade-up" role="status">
              <span className="section-eyebrow">Message Received</span>
              <h2 style={{ marginBottom: 14 }}>Thanks for reaching out.</h2>
              {FORMSPREE_ENDPOINT ? (
                <p className="cta-lead" style={{ marginBottom: 24 }}>
                  A member of our technology team will follow up shortly. If it's urgent, you can
                  also reach us directly at{" "}
                  <a href={`mailto:${COMPANY.email}`} className="text-link" style={{ display: "inline-flex" }}>
                    {COMPANY.email}
                  </a>.
                </p>
              ) : (
                <>
                  <p className="cta-lead" style={{ marginBottom: 6 }}>
                    Your email client should have opened with this message ready to send. Once you
                    send it, a member of our technology team will follow up shortly.
                  </p>
                  <p className="cta-lead" style={{ marginBottom: 24 }}>
                    Didn't open automatically? Email us directly at{" "}
                    <a href={`mailto:${COMPANY.email}`} className="text-link" style={{ display: "inline-flex" }}>
                      {COMPANY.email}
                    </a>.
                  </p>
                </>
              )}
              <Link to="/" className="text-link">Return Home &rarr;</Link>
            </div>
          ) : (
            <form className="contact-form fade-up" onSubmit={handleSubmit} noValidate ref={formRef}>
              {/* honeypot field — hidden from sighted and keyboard users, only bots fill it.
                  Name matches Formspree's own honeypot convention. */}
              <div className="hp-field" aria-hidden="true">
                <label htmlFor="company_website">Leave this field blank</label>
                <input id="company_website" name="_gotcha" type="text" tabIndex="-1" autoComplete="off" ref={honeypotRef} />
              </div>

              {/* Formspree routing hints — ignored by the mailto: fallback */}
              <input type="hidden" name="_subject" value={`[${form.topic}] Website inquiry from ${form.name || "a visitor"}`} />
              <input type="hidden" name="_replyto" value={form.email} />

              <p className="form-required-note">All fields are required unless marked optional.</p>

              <div className="form-row">
                <label htmlFor="name">Name</label>
                <input
                  id="name" name="name" type="text" value={form.name} ref={nameRef}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="Your name"
                  autoComplete="name"
                  maxLength={100}
                  aria-invalid={errors.name ? "true" : "false"}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                {errors.name && <span className="form-error" id="name-error">Error: {errors.name}</span>}
              </div>

              <div className="form-row">
                <label htmlFor="email">Email</label>
                <input
                  id="email" name="email" type="email" value={form.email} ref={emailRef}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="you@company.com"
                  autoComplete="email"
                  maxLength={150}
                  aria-invalid={errors.email ? "true" : "false"}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email && <span className="form-error" id="email-error">Error: {errors.email}</span>}
              </div>

              <div className="form-row">
                <label htmlFor="company">Company (optional)</label>
                <input
                  id="company" name="company" type="text" value={form.company}
                  onChange={(e) => update("company", e.target.value)}
                  placeholder="Company name"
                  autoComplete="organization"
                  maxLength={100}
                />
              </div>

              <div className="form-row">
                <label htmlFor="topic">Topic</label>
                <select id="topic" name="topic" value={form.topic} onChange={(e) => update("topic", e.target.value)}>
                  {TOPICS.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>

              <div className="form-row">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message" name="message" rows="5" value={form.message} ref={messageRef}
                  onChange={(e) => update("message", e.target.value)}
                  placeholder="Tell us about your project or challenge."
                  maxLength={5000}
                  aria-invalid={errors.message ? "true" : "false"}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errors.message && <span className="form-error" id="message-error">Error: {errors.message}</span>}
              </div>

              <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send Message"}
              </button>

              {status === "error" && (
                <p className="form-error" role="alert">
                  Something went wrong sending your message. Please try again, or email us
                  directly at {COMPANY.email}.
                </p>
              )}

              {status === "throttled" && (
                <p className="form-error" role="alert">
                  Please wait a moment before sending another message.
                </p>
              )}

              <p className="form-privacy">
                By submitting this form, you acknowledge our{" "}
                <Link to="/legal/privacy">Privacy Policy</Link>.
              </p>
            </form>
          )}

          <div className="contact-info fade-up">
            <div className="info-block">
              <h4>Address</h4>
              <p>{COMPANY.address}</p>
            </div>
            <div className="info-block">
              <h4>Phone</h4>
              <a href={`tel:${COMPANY.phoneHref}`}>{COMPANY.phone}</a>
            </div>
            <div className="info-block">
              <h4>Email</h4>
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            </div>
            <div className="info-block">
              <h4>Hours</h4>
              <p>Mon &ndash; Fri, 8:00 AM &ndash; 6:00 PM PT</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
