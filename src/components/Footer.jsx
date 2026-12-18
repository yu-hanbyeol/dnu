const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>© {year} DNU Studio</span>
        <nav>
          <a href="https://www.instagram.com/dnu.studio" target="_blank" rel="noreferrer">Instagram</a>
          <a href="#top">Back to top ↑</a>
        </nav>
      </div>
    </footer>
  )
}
