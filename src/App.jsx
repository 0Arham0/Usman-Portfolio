import { useState } from 'react'
import { useLenis } from './hooks/useLenis'
import { useReveal } from './hooks/useReveal'

import Cursor from './components/Cursor'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Marquee from './components/Marquee'
import Footer from './components/Footer'

import Hero from './sections/Hero'
import About from './sections/About'
import Expertise from './sections/Expertise'
import Experience from './sections/Experience'
import Services from './sections/Services'
import Foundations from './sections/Foundations'
import Contact from './sections/Contact'

export default function App() {
  const [ready, setReady] = useState(false)
  useLenis()
  useReveal()

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <Cursor />
      <Loader onDone={() => setReady(true)} />

      <Navbar />
      <main className={ready ? 'is-ready' : ''}>
        <Hero started={ready} />
        <Marquee />
        <About />
        <Expertise />
        <Experience />
        <Services />
        <Foundations />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
