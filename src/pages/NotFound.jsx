import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <header className="page-hero">
      <div className="wrap">
        <div className="eyebrow"><span className="dot"></span> ERROR 404</div>
        <h1 className="page-h1">Page not found.</h1>
        <p className="lead" style={{ maxWidth: 520 }}>
          The page you're looking for doesn't exist or has moved.
        </p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: 24 }}>Back to Home</Link>
      </div>
    </header>
  )
}
