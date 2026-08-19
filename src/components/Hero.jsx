import { NavLink } from 'react-router-dom'
import './Hero.css'

// Real photo URL (Unsplash, free license) — swap this for your own
// workshop photography whenever you have it.
const heroImage = 'https://images.unsplash.com/photo-1779031242515-205111711b23?auto=format&fit=crop&w=2000&q=80'

// Hero accepts overrides so it could be reused with different copy,
// but ships with sensible defaults for the homepage.
export default function Hero({
  eyebrow = 'Custom Furniture & Cabinetry',
  title = 'Furniture built to outlast the house it sits in.',
  subtitle = 'For fourteen years, Hearth & Timber has paired old-world joinery with modern design to build kitchens, built-ins, and heirloom furniture for homes across Western North Carolina.',
  primaryCta = { label: 'Request a Consultation', to: '/contact' },
  secondaryCta = { label: 'See Our Work', to: '/gallery' },
}) {
  return (
    <section className="hero" style={{ backgroundImage: `url(${heroImage})` }}>
      <div className="hero__scrim" />
      <div className="container hero__content">
        <p className="hero__eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="hero__subtitle">{subtitle}</p>
        <div className="hero__actions">
          <NavLink to={primaryCta.to} className="btn btn-primary">
            {primaryCta.label}
          </NavLink>
          <NavLink to={secondaryCta.to} className="btn btn-outline">
            {secondaryCta.label}
          </NavLink>
        </div>
        <dl className="hero__stats">
          <div>
            <dt>14</dt>
            <dd>Years in the workshop</dd>
          </div>
          <div>
            <dt>380+</dt>
            <dd>Pieces built by hand</dd>
          </div>
          <div>
            <dt>100%</dt>
            <dd>Solid wood, no veneer</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
