import { site } from '../data.js'
import { Arrow, Wordmark } from './Marks.jsx'

export default function Footer() {
  return (
    <footer className="wrap footer">
      <a className="brand" href="#top" aria-label="디앤유 홈"><Wordmark /></a>
      <span>© {new Date().getFullYear()} {site.name}　·　{site.location}</span>
      <a href={site.instagram} target="_blank" rel="noreferrer" aria-label={`Instagram ${site.instagramHandle} 새 창`}>
        Instagram <Arrow />
      </a>
      <a href="#top">맨 위로 <Arrow direction="up" /></a>
    </footer>
  )
}
