import { NavLink } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import TestimonialCard from '../components/TestimonialCard.jsx'
import { SERVICES, TESTIMONIALS } from '../data/content.jsx'
import '../styles/Home.css'

export default function Home() {
  return (
    <>
      <Hero />

      {/* --- Services preview grid ------------------------------------ */}
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="section-eyebrow">What We Build</p>
            <h2>Six ways to bring solid wood into your home</h2>
            <p>
              From a single restored heirloom to a full kitchen rebuild, every project starts
              the same way — a conversation about how you actually live in the space.
            </p>
          </div>

          <div className="home-services-grid">
            {SERVICES.slice(0, 3).map((service, index) => (
              <ServiceCard key={service.title} {...service} index={index} />
            ))}
          </div>

          <div className="home-services-cta">
            <NavLink to="/services" className="btn btn-secondary">
              View All Services
            </NavLink>
          </div>
        </div>
      </section>

      {/* --- Testimonials ------------------------------------------------ */}
      <section className="section home-testimonials">
        <div className="container">
          <div className="section-heading">
            <p className="section-eyebrow">Client Stories</p>
            <h2>Trusted by homeowners and builders across the valley</h2>
          </div>

          <div className="home-testimonials-grid">
            {TESTIMONIALS.map((testimonial) => (
              <TestimonialCard key={testimonial.name} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* --- CTA band ------------------------------------------------------*/}
      <section className="cta-band">
        <div className="container cta-band__inner">
          <div>
            <h2>Have a project in mind?</h2>
            <p>
              Tell us about your space and timeline — most consultations are scheduled within a
              week, and quotes typically follow within three business days.
            </p>
          </div>
          <NavLink to="/contact" className="btn btn-primary">
            Start Your Project
          </NavLink>
        </div>
      </section>
    </>
  )
}
