import { NavLink } from 'react-router-dom'
import '../styles/NotFound.css'

export default function NotFound() {
  return (
    <section className="section not-found">
      <div className="container not-found__inner">
        <p className="section-eyebrow">404</p>
        <h1>This board hasn&rsquo;t been cut yet.</h1>
        <p>The page you&rsquo;re looking for doesn&rsquo;t exist. Let&rsquo;s get you back on track.</p>
        <NavLink to="/" className="btn btn-primary">
          Back to Home
        </NavLink>
      </div>
    </section>
  )
}
