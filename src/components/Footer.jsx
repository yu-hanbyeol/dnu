import { site } from '../data.js'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="footer__mark" aria-hidden="true">DNU</p>
        <div className="footer__row">
          <span>© {year} {site.name}</span>
          <a href={site.instagram} target="_blank" rel="noreferrer">
            Instagram {site.instagramHandle}
          </a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href="#top">맨 위로</a>
        </div>
      </div>
    </footer>
  )
}
