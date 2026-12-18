import { useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Works from './components/Works.jsx'
import Services from './components/Services.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import ProjectDialog from './components/ProjectDialog.jsx'

export default function App() {
  const [selection, setSelection] = useState(null)
  const openProject = (list, index) => setSelection({ list, index })

  return (
    <div id="top">
      <a href="#main" className="skip">본문으로 건너뛰기</a>
      <Header />
      <main id="main">
        <Hero onSelect={openProject} />
        <Works onSelect={openProject} />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
      {selection && (
        <ProjectDialog projects={selection.list} initialIndex={selection.index}
          onDismiss={() => setSelection(null)} />
      )}
    </div>
  )
}
