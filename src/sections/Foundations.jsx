import { skills, education, languages } from '../data'

export default function Foundations() {
  return (
    <section className="section foundations">
      <div className="container">
        <div className="foundations__grid">
          <div className="reveal">
            <span className="section-index">05</span>
            <h2 className="section-title section-title--sm">Skills &amp; tools</h2>
            <div className="chips">
              {skills.map((s) => (
                <span className="chip" key={s}>
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="reveal" data-delay={120}>
            <span className="section-index">06</span>
            <h2 className="section-title section-title--sm">Education</h2>
            <div className="edu">
              {education.map((e) => (
                <div className="edu__item" key={e.title}>
                  <h3>{e.title}</h3>
                  <p>{e.place}</p>
                  <span>{e.years}</span>
                </div>
              ))}
            </div>

            <h2 className="section-title section-title--sm" style={{ marginTop: '2.6rem' }}>
              Languages
            </h2>
            <div className="lang">
              {languages.map((l) => (
                <div className="lang__row" key={l.name}>
                  <span>{l.name}</span>
                  <div className="lang__bar">
                    <i style={{ '--w': `${l.level}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
