import { services } from '../data'

export default function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section-head">
          <span className="section-index">04</span>
          <h2 className="section-title reveal">
            How I can <em>help you</em>
          </h2>
        </div>

        <div className="services__list">
          {services.map((s, i) => (
            <a className="srv reveal" href="#contact" data-delay={i * 70} key={s.no}>
              <span className="srv__no">{s.no}</span>
              <div className="srv__main">
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
              <span className="srv__go">→</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
