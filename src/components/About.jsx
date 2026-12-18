import { about } from '../data.js'

export default function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="wrap grid">
        <h2 className="h2 col-head" id="about-title">소개</h2>
        <div className="col-body">
          <p className="about__title">{about.title}</p>
          <p className="about__body">{about.body}</p>
          <ol className="timeline">
            {about.timeline.map((t) => (
              <li key={t.period}>
                <span className="timeline__period">{t.period}</span>
                <span>{t.role}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
