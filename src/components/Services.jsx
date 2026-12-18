import { services } from '../data.js'

export default function Services() {
  return (
    <section className="wrap section split services" id="services" aria-labelledby="services-title">
      <h2 className="section-title" id="services-title">Services</h2>
      <div className="services__list">
        {services.map((service, index) => (
          <details className="service" key={service.en} name="service" open={index === 0}>
            <summary>
              <small>{String(index + 1).padStart(2, '0')}</small>
              <span>{service.en}</span>
              <b>{service.title}</b>
              <i aria-hidden="true" />
            </summary>
            <div className="service__text">
              <p>{service.desc}</p>
              <ul>{service.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
