import { NavLink } from 'react-router-dom'
import ServiceCard from '../components/ServiceCard.jsx'
import { SERVICES } from '../data/content.jsx'
import '../styles/Services.css'

export default function Services() {
  return (
    <>
      <section className="section services-hero">
        <div className="container">
          <p className="section-eyebrow">Services</p>
          <h1>Every project starts as a conversation, not a catalog.</h1>
          <p className="services-hero__lede">
            We do not keep a stock line — everything below is a starting point for a piece
            built to your room, your wood preference, and your budget.
          </p>
        </div>
      </section>

      <section className="section services-grid-section">
        <div className="container">
          <div className="services-grid">
            {SERVICES.map((service, index) => (
              <ServiceCard key={service.title} {...service} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="section services-process">
        <div className="container">
          <div className="section-heading">
            <p className="section-eyebrow">Our Process</p>
            <h2>From first sketch to final delivery</h2>
          </div>
          <ol className="services-process__steps">
            <li>
              <span className="services-process__num">01</span>
              <div>
                <h3>Consultation</h3>
                <p>We visit your space or meet in the shop to talk scale, wood, and budget.</p>
              </div>
            </li>
            <li>
              <span className="services-process__num">02</span>
              <div>
                <h3>Design &amp; Quote</h3>
                <p>You get sketches, a species recommendation, and a firm price within a week.</p>
              </div>
            </li>
            <li>
              <span className="services-process__num">03</span>
              <div>
                <h3>Building</h3>
                <p>Lead time runs 6–14 weeks depending on scope; we send photos as it comes together.</p>
              </div>
            </li>
            <li>
              <span className="services-process__num">04</span>
              <div>
                <h3>Delivery &amp; Setup</h3>
                <p>We deliver, assemble, and do a final walk-through so everything sits exactly right.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band__inner">
          <div>
            <h2>Ready to talk through your project?</h2>
            <p>Bring a room measurement and a rough idea — we will handle the rest.</p>
          </div>
          <NavLink to="/contact" className="btn btn-primary">
            Request a Quote
          </NavLink>
        </div>
      </section>
    </>
  )
}
