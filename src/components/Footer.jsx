import { NavLink } from 'react-router-dom'
import './Footer.css'

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'Pinterest', href: 'https://pinterest.com' },
  { label: 'Houzz', href: 'https://houzz.com' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <span className="footer__mark">HT</span>
          <p>
            Hearth &amp; Timber Joinery has been shaping solid-wood furniture and cabinetry
            out of our Millbrook Lane workshop since 2011.
          </p>
        </div>

        <div className="footer__col">
          <h4>Explore</h4>
          <ul>
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/services">Services</NavLink></li>
            <li><NavLink to="/gallery">Gallery</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Visit</h4>
          <address>
            214 Millbrook Lane<br />
            Asheville, NC 28801
          </address>
          <a href="tel:+18285550142">(828) 555-0142</a>
          <a href="mailto:hello@hearthandtimber.co">hello@hearthandtimber.co</a>
        </div>

        <div className="footer__col">
          <h4>Follow</h4>
          <ul className="footer__social">
            {SOCIAL_LINKS.map((social) => (
              <li key={social.label}>
                <a href={social.href} target="_blank" rel="noreferrer noopener">
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer__bottom container">
        <p>&copy; {year} Hearth &amp; Timber Joinery Co. All rights reserved.</p>
        <p>Built by hand in Asheville, NC.</p>
      </div>
    </footer>
  )
}
