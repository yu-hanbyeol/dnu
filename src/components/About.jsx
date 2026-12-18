import { about } from '../data.js'

// 디앤유의 마침표를 여러 겹의 타원으로 펼친 그래픽입니다.
function Orbit() {
  return (
    <svg className="orbit" viewBox="0 0 360 360" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
      {Array.from({ length: 32 }, (_, i) => (
        <ellipse key={i} cx="180" cy="120" rx="62" ry="112" transform={`rotate(${i * 11.25} 180 180)`} />
      ))}
    </svg>
  )
}

export default function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="wrap split">
        <div className="about__art">
          <h2 className="section-title" id="about-title">About</h2>
          <Orbit />
        </div>
        <div>
          <p className="about__line">Design for <em>You.</em></p>
          <h3>{about.title}</h3>
          <p className="about__text">{about.body}</p>
          <ol className="timeline">
            {about.timeline.map((entry) => (
              <li key={entry.period}>
                <span>{entry.period}</span>
                <span>{entry.role}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
