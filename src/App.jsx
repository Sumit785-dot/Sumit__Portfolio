import { useState, useEffect } from 'react'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Achievements from './components/Achievements'
import Internships from './components/Internships'
import OfferLetters from './components/OfferLetters'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import ParticleBackground from './components/ParticleBackground'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Quick loading for better UX
    setTimeout(() => {
      setIsLoading(false)
    }, 500)
  }, [])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black">
        <div className="text-center">
          <div className="holographic w-20 h-20 rounded-full mx-auto mb-4 animate-spin"></div>
          <h2 className="text-2xl font-orbitron neon-text">Loading...</h2>
        </div>
      </div>
    )
  }

  return (
    <div className="relative bg-black text-white overflow-hidden">
      <ParticleBackground />
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Achievements />
      <Internships />
      <OfferLetters />
      <Certifications />
      <Contact />
    </div>
  )
}

export default App
