import { useEffect, useState } from 'react'
import { site } from '../data.js'

const links = [
  { href: '#works', label: '작업' },
  { href: '#services', label: '서비스' },
  { href: '#about', label: '소개' },
  { href: '#contact', label: '문의' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={`header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="wrap header__inner">
        <a href="#top" className="wordmark" onClick={close} aria-label={`${site.name} 처음으로`}>
          DNU
        </a>

        <nav className="nav" aria-label="주요 메뉴">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={close}>
              {l.label}
            </a>
          ))}
        </nav>

        <button
          className="menu-btn"
          aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? '닫기' : '메뉴'}
        </button>
      </div>
    </header>
  )
}
