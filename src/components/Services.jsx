import { services } from '../data.js'

export default function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="wrap grid">
        <h2 className="h2 col-head" id="services-title">서비스</h2>
        <div className="col-body services">
          {services.map((s) => (
            <article key={s.en} className="service">
              <h3 className="service__title">
                {s.title}
                <span lang="en">{s.en}</span>
              </h3>
              <p className="service__desc">{s.desc}</p>
              <ul className="service__items">
                {s.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
