import { experience } from '../data'

export default function Experience() {
  return (
    <section className="section experience" id="experience">
      <div className="container">
        <div className="section-head">
          <span className="section-index">03</span>
          <h2 className="section-title reveal">
            A track record across <em>three markets</em>
          </h2>
          <p className="section-sub reveal" data-delay={80}>
            From requirements analysis to leading consulting teams — a decade of delivery.
          </p>
        </div>

        <div className="timeline">
          {experience.map((job, i) => (
            <article className="tl reveal" data-delay={i * 100} key={job.period}>
              <div className="tl__period">
                <span className="tl__dot" />
                {job.period}
              </div>
              <div className="tl__body">
                <h3>{job.title}</h3>
                <p className="tl__org">{job.org}</p>
                <ul>
                  {job.points.map((p, j) => (
                    <li key={j}>{p}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
