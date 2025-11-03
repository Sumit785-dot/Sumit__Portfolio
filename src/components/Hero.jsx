import { motion } from 'framer-motion'
import { Download, Mail, Github, Linkedin } from 'lucide-react'
import { TypeAnimation } from 'react-type-animation'
import GeometricBackground from './GeometricBackground'

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.querySelector(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }
  
  // Disable heavy animations on mobile
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
  const animationConfig = isMobile ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 } }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <GeometricBackground />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Text Content */}
          <motion.div
            {...(isMobile ? {} : { initial: { opacity: 0, x: -100 }, animate: { opacity: 1, x: 0 }, transition: { duration: 1 } })}
            className="flex-1 text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-4"
            >
              <span className="text-neon-cyan text-xl font-rajdhani">Hello, I'm</span>
            </motion.div>

            <h1 className="glitch text-5xl md:text-7xl lg:text-8xl font-orbitron font-black mb-6" data-text="SUMIT MEWADA">
              SUMIT MEWADA
            </h1>

            <div className="text-2xl md:text-3xl lg:text-4xl font-rajdhani mb-8 h-20">
              <TypeAnimation
                sequence={[
                  'Full Stack Developer',
                  2000,
                  'AI Enthusiast',
                  2000,
                  'Problem Solver',
                  2000,
                ]}
                wrapper="span"
                speed={50}
                className="text-transparent bg-clip-text holographic"
                repeat={Infinity}
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-gray-300 text-lg md:text-xl mb-8 max-w-2xl mx-auto lg:mx-0"
            >
              Innovating at the intersection of Web Development and Artificial Intelligence | B.Tech CSE student at SISTec, Bhopal
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px #00f0ff' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('#projects')}
                className="px-8 py-4 bg-gradient-to-r from-neon-cyan to-neon-blue rounded-lg font-rajdhani font-bold text-lg hover:from-neon-blue hover:to-neon-cyan transition-all"
              >
                View Projects
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px #b000ff' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('#contact')}
                className="px-8 py-4 glass rounded-lg font-rajdhani font-bold text-lg border-2 border-neon-purple hover:bg-neon-purple/20 transition-all"
              >
                <Mail className="inline mr-2" size={20} />
                Contact Me
              </motion.button>

              <motion.a
                href="/resume.pdf"
                download
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px #ff00ff' }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 glass rounded-lg font-rajdhani font-bold text-lg border-2 border-neon-pink hover:bg-neon-pink/20 transition-all inline-flex items-center"
              >
                <Download className="mr-2" size={20} />
                Download Resume
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="flex gap-6 mt-8 justify-center lg:justify-start"
            >
              <motion.a
                href="https://www.linkedin.com/in/sumit-mewadaa420/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 360, color: '#00f0ff' }}
                className="text-white hover:text-neon-cyan transition-colors"
              >
                <Linkedin size={32} />
              </motion.a>
              <motion.a
                href="https://github.com/Sumit785-dot"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 360, color: '#b000ff' }}
                className="text-white hover:text-neon-purple transition-colors"
              >
                <Github size={32} />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Profile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="flex-1 flex justify-center"
          >
            <div className="relative">
              <motion.div
                animate={{
                  boxShadow: [
                    '0 0 20px #00f0ff, 0 0 40px #00f0ff, 0 0 60px #00f0ff',
                    '0 0 30px #b000ff, 0 0 60px #b000ff, 0 0 90px #b000ff',
                    '0 0 20px #00f0ff, 0 0 40px #00f0ff, 0 0 60px #00f0ff',
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-neon-cyan animate-float"
              >
                <img 
                  src="/images/internships/my.jpeg" 
                  alt="Sumit Mewada" 
                  className="w-full h-full object-cover"
                />
              </motion.div>

            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 1.5, y: { duration: 1.5, repeat: Infinity } }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-neon-cyan rounded-full flex justify-center">
          <div className="w-1 h-3 bg-neon-cyan rounded-full mt-2 animate-pulse"></div>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
