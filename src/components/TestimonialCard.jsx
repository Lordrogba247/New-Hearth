import './TestimonialCard.css'

export default function TestimonialCard({ quote, name, role, initials }) {
  return (
    <figure className="testimonial-card">
      <span className="testimonial-card__quotemark" aria-hidden="true">
        &ldquo;
      </span>
      <blockquote>{quote}</blockquote>
      <figcaption>
        <span className="testimonial-card__avatar">{initials}</span>
        <span>
          <strong>{name}</strong>
          <small>{role}</small>
        </span>
      </figcaption>
    </figure>
  )
}
