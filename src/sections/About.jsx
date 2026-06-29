import { profile, aboutParagraphs, aboutFacts } from '../data'

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="section-head">
          <span className="section-index">01</span>
          <h2 className="section-title reveal">
            A consultant who speaks both
            <br />
            <em>business</em> and <em>system</em>.
          </h2>
        </div>

        <div className="about__grid">
          <div className="about__lead">
            {aboutParagraphs.map((p, i) => (
              <p className="reveal" data-delay={i * 90} key={i}>
                {p}
              </p>
            ))}
          </div>

          <aside className="about__card reveal" data-delay={120}>
            <div className="about__portrait">
              <img src={profile.portrait} alt={profile.name} loading="lazy" />
              <span className="about__portrait-tag">{profile.mark}</span>
            </div>
            <h3>{profile.name}</h3>
            <p className="about__role">Manager — ERP, HRMS &amp; CRM</p>
            <ul className="about__facts">
              {aboutFacts.map((f) => (
                <li key={f.label}>
                  <span>{f.label}</span>
                  <strong>{f.value}</strong>
                </li>
              ))}
            </ul>
            <a href="#contact" className="btn btn--primary btn--block">
              Get in touch <span className="arrow">→</span>
            </a>
          </aside>
        </div>
      </div>
    </section>
  )
}
