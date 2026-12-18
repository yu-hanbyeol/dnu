import { useEffect, useRef, useState } from 'react'

// 마우스가 있는 기기에서만 보이는 커서.
// data-cursor 속성이 있는 요소 위에서는 원이 커지며 글자를 보여줍니다.
export default function Cursor() {
  const dot = useRef(null)
  const [label, setLabel] = useState('')
  const [enabled] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches,
  )

  useEffect(() => {
    if (!enabled) return
    const el = dot.current
    let x = 0
    let y = 0
    let cx = 0
    let cy = 0
    let raf = 0
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const move = (e) => {
      x = e.clientX
      y = e.clientY
      const target = e.target.closest?.('[data-cursor]')
      setLabel(target ? target.dataset.cursor : '')
      el.classList.add('is-visible')
    }
    const leave = () => el.classList.remove('is-visible')

    const tick = () => {
      const k = reduce ? 1 : 0.2
      cx += (x - cx) * k
      cy += (y - cy) * k
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', leave)
    raf = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      cancelAnimationFrame(raf)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div ref={dot} className={`cursor${label ? ' is-label' : ''}`} aria-hidden="true">
      <span>{label}</span>
    </div>
  )
}
