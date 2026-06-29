import { profile } from '../data'
import Magnetic from '../components/Magnetic'

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="contact__glow" aria-hidden="true" />
      <div className="container contact__inner reveal">
        <span className="section-index">07</span>
        <h2 className="contact__title">
          Let's build something that
          <br />
          <em>works for your business.</em>
        </h2>
        <p className="contact__lede">
          Whether you're scoping a new Sage X3 implementation or want to get more from the system
          you already run — I'd love to talk.
        </p>

        <div className="contact__actions">
          <Magnetic strength={0.3}>
            <a className="btn btn--primary btn--lg" href={`mailto:${profile.email}`}>
              Email me <span className="arrow">→</span>
            </a>
          </Magnetic>
          <Magnetic strength={0.3}>
            <a
              className="btn btn--ghost btn--lg"
              href={profile.whatsapp}
              target="_blank"
              rel="noopener"
            >
              WhatsApp
            </a>
          </Magnetic>
        </div>

        <div className="contact__links">
          <a href={`mailto:${profile.email}`}>
            <span className="contact__lbl">Email</span>
            {profile.email}
          </a>
          <a href={`tel:${profile.phone}`}>
            <span className="contact__lbl">Phone</span>
            {profile.phoneDisplay}
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener">
            <span className="contact__lbl">LinkedIn</span>
            {profile.linkedinHandle}
          </a>
          <div>
            <span className="contact__lbl">Based in</span>
            {profile.location}
          </div>
        </div>
      </div>
    </section>
  )
}
