import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Works from './components/Works.jsx'
import Services from './components/Services.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Cursor from './components/Cursor.jsx'

export default function App() {
  return (
    <>
      <a href="#main" className="skip">본문으로 건너뛰기</a>
      <Header />
      <main id="main">
        <Hero />
        <Works />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
      <Cursor />
    </>
  )
}
