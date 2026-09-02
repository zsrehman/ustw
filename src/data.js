export const CAPABILITIES = [
  {
    id: "SYS-01",
    name: "AI Solutions & Automation",
    short: "AI-enabled applications and workflow automation built around real outcomes.",
    long: "We design AI-enabled applications, intelligent workflows, copilots, and automation that connect securely with the systems and data your organization already uses — integrated into how your business runs, not bolted on as a separate tool.",
  },
  {
    id: "SYS-02",
    name: "Cloud Solutions & Infrastructure",
    short: "Cloud platforms designed for performance, scale, and control.",
    long: "From migration to architecture to ongoing management, we build cloud environments that scale with demand, control cost, and give your team clear visibility and control over infrastructure.",
  },
  {
    id: "SYS-03",
    name: "Cybersecurity & Compliance",
    short: "Security programs that protect systems, data, and continuity.",
    long: "We design and run security programs — assessments, monitoring, hardening, and response — built to protect regulated and mission-critical environments without slowing the business down.",
  },
  {
    id: "SYS-04",
    name: "Network & Infrastructure Solutions",
    short: "Resilient network infrastructure built to stay online.",
    long: "We design, deploy, and support network infrastructure engineered for uptime, security, and performance — from a single office to a multi-site enterprise footprint.",
  },
  {
    id: "SYS-05",
    name: "Custom Software Development",
    short: "Software engineered around how your business actually works.",
    long: "We build custom software around your real processes and data, not a generic template — delivered with the reliability, security, and maintainability an enterprise environment requires.",
  },
  {
    id: "SYS-06",
    name: "Mobile Application Development",
    short: "Mobile applications built for reliability and everyday use.",
    long: "We design and build mobile applications for iOS and Android that are fast, secure, and built to hold up under real daily use, not just a demo.",
  },
  {
    id: "SYS-07",
    name: "Web Application & Website Development",
    short: "High-performance websites that represent your business well.",
    long: "We design and build modern, high-performance websites and web applications — from marketing sites to complex portals — that load fast, work everywhere, and represent your business the way it deserves.",
  },
  {
    id: "SYS-08",
    name: "E-Commerce & Digital Commerce",
    short: "Commerce platforms built to convert and scale with demand.",
    long: "We build and optimize e-commerce and digital commerce platforms engineered to convert, handle peak demand, and integrate cleanly with the payment, inventory, and fulfillment systems you already run.",
  },
  {
    id: "SYS-09",
    name: "Disaster Recovery & Business Continuity",
    short: "Recovery plans that keep operations running when it matters most.",
    long: "We design disaster recovery and business continuity plans so that when something goes wrong, your business has a clear, tested path back to operating — not a scramble.",
  },
  {
    id: "SYS-10",
    name: "Backup & Data Protection",
    short: "Data protection built for continuity, not just compliance.",
    long: "We implement backup and data protection solutions built for genuine business continuity — regularly tested, properly secured, and designed to restore quickly, not just check a compliance box.",
  },
  {
    id: "SYS-11",
    name: "Managed IT Support",
    short: "Responsive support that keeps technology out of your way.",
    long: "Our managed IT support team keeps your day-to-day technology running so your people can focus on their work, with responsive support when something needs attention.",
  },
  {
    id: "SYS-12",
    name: "Technology Consulting & Strategy",
    short: "Strategic guidance for organizations modernizing at scale.",
    long: "We advise leadership teams on technology strategy, modernization roadmaps, and vendor decisions — grounded in what will actually move the business forward, not the latest trend.",
  },
]

export const INDUSTRIES = [
  "Government & Public Sector",
  "Banking & Financial Services",
  "Healthcare",
  "Insurance",
  "Retail & E-Commerce",
  "Education",
  "Manufacturing",
  "Professional Services",
  "Technology Companies",
  "Small & Medium Businesses",
  "Enterprise Organizations",
]

// The two markets called out specifically in the brief get a fuller
// featured treatment on Home and the Industries page.
export const FEATURED_INDUSTRIES = [
  {
    id: "government",
    eyebrow: "Government & Public Sector",
    title: "Modern Technology for Modern Public Services",
    copy: "Secure infrastructure, digital platforms, automation, and AI-enabled workflows built to meet the reliability and compliance standards public sector organizations require.",
    cta: "Explore Government Solutions",
    topic: "Government Solutions",
  },
  {
    id: "banking",
    eyebrow: "Banking & Financial Services",
    title: "Technology Built for High-Trust Environments",
    copy: "Modern applications, secure infrastructure, AI-enabled operations, and resilient platforms designed for the security and continuity financial institutions depend on.",
    cta: "Explore Financial Services Solutions",
    topic: "Financial Services Solutions",
  },
]

export const OTHER_INDUSTRIES = INDUSTRIES.filter(
  (i) => i !== "Government & Public Sector" && i !== "Banking & Financial Services"
)

// AI is positioned as a dedicated strategic focus, not just one capability
// among twelve — this drives the homepage AI section and the AI Solutions
// page. Grouped into three categories to read as an architecture story
// rather than a flat service list.
export const AI_CATEGORIES = [
  {
    name: "Build",
    items: [
      { name: "Generative AI", desc: "Applied generative AI built into real workflows, not a novelty demo." },
      { name: "AI Assistants & Copilots", desc: "Assistants that work inside the tools your teams already use." },
      { name: "Conversational AI", desc: "Voice and chat interfaces for customers and internal teams alike." },
    ],
  },
  {
    name: "Automate",
    items: [
      { name: "Document Intelligence", desc: "Automated extraction and understanding of unstructured documents." },
      { name: "Workflow Automation", desc: "AI-driven automation for the repetitive work that slows teams down." },
      { name: "Predictive Analytics", desc: "Models that turn historical data into forward-looking decisions." },
    ],
  },
  {
    name: "Integrate",
    items: [
      { name: "RAG / Enterprise Knowledge Assistants", desc: "AI grounded in your own documents, systems, and data." },
      { name: "AI-Enabled Applications", desc: "Custom software with AI built into the core, not bolted on after." },
      { name: "AI Integration With Existing Systems", desc: "Connecting AI capability to the platforms you already run." },
    ],
  },
]

export const AI_SOLUTIONS = AI_CATEGORIES.flatMap((c) => c.items)

// A compact "we ship production AI, not demos" section for the AI Solutions
// page — substantiates the claim rather than just asserting it.
export const AI_PROCESS_STEPS = [
  { id: "01", name: "Discover", desc: "Identify workflows where AI can create measurable value." },
  { id: "02", name: "Architect", desc: "Design around your systems, data, security, and governance requirements." },
  { id: "03", name: "Build & Integrate", desc: "Develop the AI capability and connect it with existing applications and workflows." },
  { id: "04", name: "Operate & Improve", desc: "Evaluate quality, monitor performance, control access, and continuously improve outcomes." },
]

// Compact enterprise-AI trust signals — the questions government/financial
// buyers actually ask before adopting AI. Kept to principle-level language;
// don't imply specific certifications the company hasn't confirmed.
export const AI_TRUST_PRINCIPLES = [
  "Data Security",
  "Access Control",
  "Human Oversight",
  "Model Evaluation",
  "System Integration",
  "Monitoring",
]

// A compact delivery-method section for the homepage — procurement-minded
// visitors (government, banking) want to see how work actually gets done.
export const PROCESS_STEPS = [
  { id: "01", name: "Discover", desc: "Understand the problem." },
  { id: "02", name: "Architect", desc: "Design the solution." },
  { id: "03", name: "Build", desc: "Engineer and test." },
  { id: "04", name: "Deploy", desc: "Release safely." },
  { id: "05", name: "Optimize", desc: "Support and improve." },
]

export const COMPANY = {
  address: "5533 Tampa Ave, Tarzana, CA 91356",
  phone: "+1-213-720-8838",
  phoneHref: "+12137208838",
  email: "info@ustechnologyworld.com",
}

// Formspree endpoint for the contact form. Sign up at https://formspree.io,
// create a form, and paste the resulting endpoint here — it looks like
// "https://formspree.io/f/xxxxxxxx". Leave it blank to keep the current
// mailto: fallback behavior (no signup required, but submissions open the
// visitor's email client instead of being collected directly).
export const FORMSPREE_ENDPOINT = "https://formspree.io/f/mbgjygbn"

// About page — replaces a second, redundant list of the 12 capabilities
// with the company's actual operating philosophy.
export const OPERATING_PRINCIPLES = [
  {
    id: "01",
    name: "Understand before building",
    desc: "We begin with the business problem, existing environment, users, constraints, and desired outcome.",
  },
  {
    id: "02",
    name: "Design for the real environment",
    desc: "Architecture accounts for security, integration, performance, resilience, and maintainability from the start.",
  },
  {
    id: "03",
    name: "Integrate rather than isolate",
    desc: "New technology should work with the systems and workflows your organization already relies on.",
  },
  {
    id: "04",
    name: "Stay accountable after launch",
    desc: "Delivery doesn't end at deployment. We support, improve, and help keep critical systems running.",
  },
]

// Hero trust-badge row: qualitative capability descriptors rather than
// invented metrics (years operating, client counts, uptime %, etc. aren't
// verified, so they don't belong here). This reuses the exact phrasing
// already established and reviewed on the Services page hero.
export const HERO_TRUST_BADGES = [
  { icon: "sparkle", label: "AI-Enabled" },
  { icon: "shield", label: "Secure by Design" },
  { icon: "cloud", label: "Cloud Ready" },
  { icon: "scaleUp", label: "Built for Scale" },
]

// Three quick-glance capability teasers shown directly under the hero,
// ahead of the full 12-capability grid further down the page.
export const HERO_QUICK_CAPS = [
  {
    icon: "cloud",
    title: "Cloud & AI",
    desc: "Modernize with intelligent cloud solutions and AI-driven automation.",
    to: "/ai-solutions",
    accent: "blue",
  },
  {
    icon: "shield",
    title: "Cyber Security",
    desc: "Protect what matters with proactive, layered security and compliance.",
    to: "/services#sys-03",
    accent: "red",
  },
  {
    icon: "code",
    title: "Custom Software",
    desc: "Build scalable, secure software solutions tailored to your business goals.",
    to: "/services#sys-05",
    accent: "blue",
  },
]
