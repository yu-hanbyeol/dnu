import { useEffect, useRef, useState } from 'react'

const OPTIONS = { threshold: 0.15 }
const supported = typeof window !== 'undefined' && 'IntersectionObserver' in window

// 요소가 화면에 들어오면 한 번만 true가 됩니다.
export default function useReveal() {
  const ref = useRef(null)
  const [shown, setShown] = useState(!supported)

  useEffect(() => {
    const el = ref.current
    if (!el || shown) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShown(true)
        io.disconnect()
      }
    }, OPTIONS)
    io.observe(el)
    return () => io.disconnect()
  }, [shown])

  return [ref, shown]
}
