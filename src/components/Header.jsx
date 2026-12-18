import { useEffect, useRef, useState } from 'react'
import { site } from '../data.js'
import { Arrow, Wordmark } from './Marks.jsx'

const links = [
  { href: '#works', label: 'Works' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const header = useRef(null)
  const toggle = useRef(null)
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    function outside(event) {
      if (!header.current.contains(event.target)) close()
    }
    function escape(event) {
      if (event.key === 'Escape') {
        close()
        toggle.current.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 761px)')
    desktop.addEventListener('change', close)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', escape)
    return () => {
      desktop.removeEventListener('change', close)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  return (
    <header ref={header} className={`header${open ? ' is-open' : ''}`}>
      <div className="wrap header__inner">
        <a href="#top" className="brand" onClick={close} aria-label={`${site.name} 처음으로`}>
          <Wordmark />
        </a>
        <button ref={toggle} type="button" className="menu-toggle" aria-controls="navigation"
          aria-expanded={open} aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
        <nav id="navigation" aria-label="주요 메뉴">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={close}>
              {link.label}<Arrow direction="down" />
            </a>
          ))}
        </nav>
        <a className="pill header__inquiry" href="#contact" onClick={close}>
          프로젝트 문의 <Arrow />
        </a>
      </div>
    </header>
  )
}
