import { MotionConfig } from 'framer-motion'
import { LensProvider } from './hooks/useLens.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Challenge from './components/Challenge.jsx'
import Skills from './components/Skills.jsx'
import Background from './components/Background.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LensProvider>
        <a href="#main" className="btn-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]">
          Skip to content
        </a>
        <Navbar />
        <main id="main">
          <Hero />
          <Experience />
          <Projects />
          <Challenge />
          <Skills />
          <Background />
          <Contact />
        </main>
        <Footer />
      </LensProvider>
    </MotionConfig>
  )
}
