import './ServiceCard.css'

// icon is a small inline SVG path set passed in from the services data list,
// so no icon library dependency is needed.
export default function ServiceCard({ icon, title, description, index = 0 }) {
  return (
    <article className="service-card" style={{ '--stagger': index }}>
      <div className="service-card__icon" aria-hidden="true">
        {icon}
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}
