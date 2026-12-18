import { useRef } from 'react'
import { Arrow } from './Marks.jsx'

// 작품 위에서만 포인터를 따라다니며, 움직임이 없는 동안에는 별도 렌더링을 하지 않습니다.
export default function Cursor({ children, onClick, label }) {
  const cursor = useRef(null)

  function move(event) {
    if (event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    cursor.current.style.transform = `translate3d(${event.clientX - rect.left}px, ${event.clientY - rect.top}px, 0)`
  }

  return (
    <button type="button" className="art-button" aria-label={label} aria-haspopup="dialog"
      onClick={onClick} onPointerMove={move}>
      {children}
      <span className="cursor" ref={cursor} aria-hidden="true"><span>View <Arrow /></span></span>
    </button>
  )
}
