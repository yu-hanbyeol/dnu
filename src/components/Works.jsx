import { useState } from 'react'
import { works, filters } from '../data.js'

export default function Works() {
  const [active, setActive] = useState('전체')
  const list = active === '전체' ? works : works.filter((w) => w.cat === active)

  return (
    <section className="section section--dark" id="works">
      <div className="container">
        <div className="section__head section__head--row">
          <div>
            <p className="eyebrow">Selected Works</p>
            <h2 className="section__title">최근 작업</h2>
          </div>
          <div className="filters" role="tablist">
            {filters.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={active === f}
                className={`chip ${active === f ? 'is-active' : ''}`}
                onClick={() => setActive(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="works">
          {list.map((w) => (
            <article key={w.title} className={`work work--${w.size} tone--${w.tone}`}>
              <div className="work__thumb">
                <span className="work__mark" aria-hidden="true">✦</span>
              </div>
              <div className="work__meta">
                <h3>{w.title}</h3>
                <span>{w.cat}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
