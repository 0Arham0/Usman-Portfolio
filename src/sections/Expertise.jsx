import { expertise } from '../data'

export default function Expertise() {
  return (
    <section className="section expertise" id="expertise">
      <div className="container">
        <div className="section-head">
          <span className="section-index">02</span>
          <h2 className="section-title reveal">
            Core <em>expertise</em>
          </h2>
          <p className="section-sub reveal" data-delay={80}>
            End-to-end capability across the full Sage X3 lifecycle — from discovery to go-live and
            beyond.
          </p>
        </div>

        <div className="cards">
          {expertise.map((c, i) => (
            <article className="card reveal" data-delay={(i % 3) * 90} key={c.num}>
              <div className="card__top">
                <span className="card__num">{c.num}</span>
                <span className="card__plus">+</span>
              </div>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
              <ul className="card__tags">
                {c.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
