import { useEffect, useRef, useState } from 'react'
import Artwork from './Artwork.jsx'
import { Arrow } from './Marks.jsx'

export default function ProjectDialog({ projects, initialIndex, onDismiss }) {
  const ref = useRef(null)
  const [index, setIndex] = useState(initialIndex)
  const work = projects[index]

  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  function step(offset) {
    setIndex((i) => (i + projects.length + offset) % projects.length)
    ref.current.scrollTop = 0
  }

  function close() {
    // DOM에서 제거하기 전에 닫아야 브라우저가 처음 눌렀던 버튼으로 초점을 돌립니다.
    ref.current.close()
    onDismiss()
  }

  return (
    <dialog ref={ref} className="project-dialog" aria-labelledby="project-title"
      onCancel={(event) => { event.preventDefault(); close() }}
      onClick={(event) => { if (event.target === event.currentTarget) close() }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') step(1)
        if (event.key === 'ArrowLeft') step(-1)
      }}>
      <div className="detail">
        <div className="detail__bar">
          <span>{work.cat}　/　{work.year}</span>
          <button type="button" onClick={close} aria-label="상세 닫기" className="detail__close">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="m4 4 16 16M4 20 20 4" />
            </svg>
          </button>
        </div>
        <div className="detail__image">
          <Artwork key={work.title} work={work} priority />
        </div>
        <div className="detail__body" aria-live="polite" aria-atomic="true">
          <div>
            <h2 id="project-title">{work.title}</h2>
            <p>{work.concept ? '콘셉트 프로젝트' : work.client}</p>
          </div>
          <div>
            <strong>{work.scope}</strong>
            <p>{work.summary}</p>
          </div>
        </div>
        <div className="detail__bottom">
          <a className="pill" href="#contact" onClick={close}>프로젝트 문의 <Arrow /></a>
          {projects.length > 1 && (
            <div className="pager">
              <button type="button" className="circle" aria-label="이전 작업" onClick={() => step(-1)}>
                <Arrow direction="left" />
              </button>
              <button type="button" className="circle" aria-label="다음 작업" onClick={() => step(1)}>
                <Arrow direction="right" />
              </button>
            </div>
          )}
        </div>
      </div>
    </dialog>
  )
}
