import { useRef, useState } from 'react'
import { hero, works } from '../data.js'
import Artwork from './Artwork.jsx'
import Cursor from './Cursor.jsx'
import { Arrow, Star } from './Marks.jsx'

const featured = works.filter((work) => work.featured)
const slides = featured.length ? featured : works.slice(0, 1)
const number = (value) => String(value).padStart(2, '0')

export default function Hero({ onSelect }) {
  const [index, setIndex] = useState(0)
  const touch = useRef(null)
  const swiped = useRef(false)
  const work = slides[index]
  const step = (offset) => setIndex((i) => (i + offset + slides.length) % slides.length)

  function startSwipe(event) {
    touch.current = event.touches.length === 1 ? event.touches[0] : null
    swiped.current = false
  }

  function endSwipe(event) {
    if (!touch.current) return
    const dx = event.changedTouches[0].clientX - touch.current.clientX
    const dy = event.changedTouches[0].clientY - touch.current.clientY
    touch.current = null
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      step(dx < 0 ? 1 : -1)
      swiped.current = true
    }
  }

  return (
    <section className="wrap intro" aria-labelledby="hero-title">
      <div className="intro__mast">
        <h1 id="hero-title">
          {hero.title[0]} <em>&amp;</em> {hero.title[1]}<span>.</span>
        </h1>
        <div className="intro__aside">
          <Star />
          <p>{hero.lead.map((line) => <span key={line}>{line}</span>)}</p>
        </div>
      </div>
      {work && (
        <div className="feature" role="region" aria-label="대표 프로젝트" aria-roledescription="캐러셀"
          onKeyDown={(event) => {
            if (event.key === 'ArrowRight') step(1)
            if (event.key === 'ArrowLeft') step(-1)
          }}>
          <div className="feature__stage" onTouchStart={startSwipe} onTouchEnd={endSwipe}
            onTouchCancel={() => { touch.current = null }}>
            <Cursor label={`${work.title} 상세 보기`} onClick={(event) => {
              if (!swiped.current || event.detail === 0) onSelect(slides, index)
              swiped.current = false
            }}>
              <span key={work.title} className="feature__image">
                <Artwork work={work} priority sizes="(max-width: 760px) 1300px, 94vw" />
              </span>
            </Cursor>
          </div>
          <div className="feature__bar">
            <div className="feature__caption" aria-live="polite" aria-atomic="true">
              <button type="button" aria-haspopup="dialog" onClick={() => onSelect(slides, index)}>
                {work.title} <Arrow />
              </button>
              <span>{work.cat}{work.concept && ' · 콘셉트'}</span>
            </div>
            {slides.length > 1 && (
              <div className="feature__controls">
                <div className="position" aria-hidden="true">
                  {number(index + 1)}
                  <span><i style={{ width: `${100 / slides.length}%`, transform: `translateX(${index * 100}%)` }} /></span>
                  {number(slides.length)}
                </div>
                <button type="button" className="circle" aria-label="이전 대표 프로젝트" onClick={() => step(-1)}>
                  <Arrow direction="left" />
                </button>
                <button type="button" className="circle" aria-label="다음 대표 프로젝트" onClick={() => step(1)}>
                  <Arrow direction="right" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
