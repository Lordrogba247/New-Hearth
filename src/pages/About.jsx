import '../styles/About.css'

// Real photo URL (Unsplash, free license) — swap this for your own
// workshop/team photography whenever you have it.
const aboutImage = 'https://images.unsplash.com/photo-1645651964715-d200ce0939cc?auto=format&fit=crop&w=1600&q=80'

const VALUES = [
  {
    title: 'Solid wood, always',
    body: 'No particleboard, no veneer over MDF. If it leaves our shop, it is hardwood all the way through.',
  },
  {
    title: 'Joinery over hardware',
    body: 'Mortise-and-tenon and dovetail joints do the structural work; screws and brackets are a last resort, not a first one.',
  },
  {
    title: 'Two sets of hands per piece',
    body: 'Every commission is built by the same two people from first cut to final delivery, so nothing gets lost in handoff.',
  },
]

const TEAM = [
  { name: 'Owen Castellanos', role: 'Founder & Master Joiner', initials: 'OC' },
  { name: 'Ines Falkenrath', role: 'Design Lead & Finisher', initials: 'IF' },
  { name: 'Reuben Achterberg', role: 'Shop Manager & Fabricator', initials: 'RA' },
]

export default function About() {
  return (
    <>
      <section className="section about-hero">
        <div className="container about-hero__grid">
          <div>
            <p className="section-eyebrow">Our Story</p>
            <h1>A two-person shop that grew by never rushing a joint.</h1>
            <p>
              Hearth &amp; Timber started in 2011 in a rented one-car garage, when Owen
              Castellanos left a production furniture factory frustrated by how much good wood
              was wasted on shortcuts. Fourteen years later, we are still a small shop by
              choice — three people, one workshop on Millbrook Lane, and a six-month backlog of
              clients willing to wait for it.
            </p>
            <p>
              We believe furniture should be repairable, not replaceable. Every piece we build
              is designed so a joint can be reglued, a top can be resurfaced, and the whole
              thing can be handed down instead of landfilled.
            </p>
          </div>
          <img src={aboutImage} alt="Joiner shaping a wooden beam by hand" className="about-hero__image" />
        </div>
      </section>

      <section className="section about-values">
        <div className="container">
          <div className="section-heading">
            <p className="section-eyebrow">How We Work</p>
            <h2>Three rules we have never broken</h2>
          </div>
          <div className="about-values__grid">
            {VALUES.map((value) => (
              <div className="about-values__card" key={value.title}>
                <h3>{value.title}</h3>
                <p>{value.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-team">
        <div className="container">
          <div className="section-heading">
            <p className="section-eyebrow">Meet the Team</p>
            <h2>The three people who will build your piece</h2>
          </div>
          <div className="about-team__grid">
            {TEAM.map((member) => (
              <div className="about-team__card" key={member.name}>
                <span className="about-team__avatar">{member.initials}</span>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
