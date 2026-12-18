import { useState } from 'react'
import { works } from '../data.js'
import useReveal from '../useReveal.js'
import Artwork from './Artwork.jsx'
import Cursor from './Cursor.jsx'
import { Arrow } from './Marks.jsx'

const filters = ['전체', ...new Set(works.map((work) => work.cat))]

// 첫 화면과 바로 이어지는 그리드에서 같은 이미지가 연달아 나오지 않도록 순서를 회전합니다.
const gallery = [...works.slice(1), ...works.slice(0, 1)]

function Work({ work, onOpen }) {
  const [ref, shown] = useReveal()
  return (
    <article ref={ref} className={`work${shown ? ' is-shown' : ''}`}>
      <Cursor label={`${work.title} 상세 보기`} onClick={onOpen}>
        <span className="work__art">
          <Artwork work={work} sizes="(max-width: 760px) 95vw, 48vw" />
        </span>
        <span className="work__caption">
          <strong>{work.title}</strong>
          <Arrow />
          <span>{work.cat}　/　{work.year}{work.concept && '　/　콘셉트'}</span>
        </span>
      </Cursor>
    </article>
  )
}

export default function Works({ onSelect }) {
  const [active, setActive] = useState('전체')
  const list = active === '전체' ? gallery : gallery.filter((work) => work.cat === active)
  return (
    <section className="wrap section projects" id="works" aria-labelledby="works-title">
      <div className="projects__head">
        <h2 className="section-title" id="works-title">
          Selected Works<sup aria-live="polite">({String(list.length).padStart(2, '0')})</sup>
        </h2>
        <div className="filters" role="group" aria-label="분야별 작업 보기">
          {filters.map((filter) => (
            <button type="button" key={filter} aria-pressed={active === filter}
              onClick={() => setActive(filter)}>{filter}</button>
          ))}
        </div>
      </div>
      <div className="work-grid">
        {list.map((work, index) => (
          <Work key={work.title} work={work} onOpen={() => onSelect(list, index)} />
        ))}
      </div>
    </section>
  )
}
