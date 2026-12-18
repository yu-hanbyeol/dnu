import { useState } from 'react'
import { works, filters } from '../data.js'
import useReveal from '../useReveal.js'

function Thumb({ work }) {
  const [failed, setFailed] = useState(!work.image)

  // 이미지 파일이 없으면 프로젝트명으로 만든 임시 화면을 보여줍니다.
  if (failed) {
    return (
      <div className={`thumb thumb--placeholder tone-${work.tone}`}>
        <span className="thumb__type">{work.title}</span>
        <span className="thumb__hint">
          {work.cat} {work.year}
        </span>
      </div>
    )
  }

  return (
    <div className="thumb">
      <img src={work.image} alt={`${work.title} 작업 이미지`} loading="lazy" onError={() => setFailed(true)} />
    </div>
  )
}

function WorkItem({ work, index }) {
  const [ref, shown] = useReveal()
  return (
    <article
      ref={ref}
      className={`work${index % 2 ? ' work--flip' : ''}${shown ? ' is-shown' : ''}`}
      data-cursor="자세히"
    >
      <div className="work__media">
        <Thumb work={work} />
      </div>
      <div className="work__info">
        <h3 className="work__title">{work.title}</h3>
        <p className="work__summary">{work.summary}</p>
        <dl className="work__meta">
          <div>
            <dt>분야</dt>
            <dd>{work.cat}</dd>
          </div>
          <div>
            <dt>클라이언트</dt>
            <dd>{work.client}</dd>
          </div>
          <div>
            <dt>연도</dt>
            <dd>{work.year}</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}

export default function Works() {
  const [active, setActive] = useState('전체')
  const list = active === '전체' ? works : works.filter((w) => w.cat === active)

  return (
    <section className="section works-section" id="works" aria-labelledby="works-title">
      <div className="wrap">
        <div className="works-head">
          <h2 className="h2" id="works-title">
            작업
            <sup>{list.length}</sup>
          </h2>
          <div className="filters" role="group" aria-label="분야별로 보기">
            {filters.map((f) => (
              <button
                key={f}
                aria-pressed={active === f}
                className={`filter${active === f ? ' is-active' : ''}`}
                onClick={() => setActive(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="works-list" key={active}>
          {list.map((w, i) => (
            <WorkItem key={w.title} work={w} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
