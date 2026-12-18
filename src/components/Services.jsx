import { services } from '../data.js'

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">Services</p>
          <h2 className="section__title">무엇을 만드나요</h2>
        </div>

        <ul className="services">
          {services.map((s) => (
            <li key={s.no} className="service">
              <span className="service__no">{s.no}</span>
              <div>
                <h3 className="service__title">
                  {s.title} <small>{s.en}</small>
                </h3>
                <p className="service__desc">{s.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
