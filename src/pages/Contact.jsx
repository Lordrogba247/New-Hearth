import ContactForm from '../components/ContactForm.jsx'
import '../styles/Contact.css'

const HOURS = [
  { day: 'Monday – Friday', time: '8:00 AM – 5:00 PM' },
  { day: 'Saturday', time: '9:00 AM – 1:00 PM (by appointment)' },
  { day: 'Sunday', time: 'Closed' },
]

const SOCIALS = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'Pinterest', href: 'https://pinterest.com' },
  { label: 'Houzz', href: 'https://houzz.com' },
]

export default function Contact() {
  return (
    <section className="section contact-page">
      <div className="container">
        <div className="section-heading">
          <p className="section-eyebrow">Get In Touch</p>
          <h1>Let&rsquo;s talk about your project</h1>
          <p>
            Fill out the form below with a few details, or reach out by phone or email — either
            way, expect to hear back within one business day.
          </p>
        </div>

        <div className="contact-page__grid">
          <ContactForm />

          <div className="contact-page__side">
            <div className="contact-page__card">
              <h3>Business Hours</h3>
              <ul className="contact-page__hours">
                {HOURS.map((item) => (
                  <li key={item.day}>
                    <span>{item.day}</span>
                    <span>{item.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="contact-page__card">
              <h3>Visit the Shop</h3>
              <p>214 Millbrook Lane, Asheville, NC 28801</p>
              <a href="tel:+18285550142">(828) 555-0142</a>
              <a href="mailto:hello@hearthandtimber.co">hello@hearthandtimber.co</a>
            </div>

            <div className="contact-page__card">
              <h3>Follow Along</h3>
              <div className="contact-page__socials">
                {SOCIALS.map((social) => (
                  <a key={social.label} href={social.href} target="_blank" rel="noreferrer noopener">
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="contact-page__map">
  <iframe
    src="https://maps.google.com/maps?q=214%20Millbrook%20Lane%2C%20Asheville%2C%20NC&t=&z=15&ie=UTF8&iwloc=&output=embed"
    width="100%"
    height="100%"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    title="214 Millbrook Lane, Asheville, NC"
  />
</div>
      </div>
    </section>
  )
}
