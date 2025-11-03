import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { TypeAnimation } from 'react-type-animation'
import { GraduationCap, Code, Trophy, Rocket } from 'lucide-react'

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const skills = [
    { name: 'Full Stack Development', icon: '💻'},
    { name: 'React.js & Next.js', icon: '⚛️' },
    { name: 'Django & Python', icon: '🐍' },
    { name: 'AI/ML Integration', icon: '🤖' },
    { name: 'Team Leadership', icon: '👥' },
    { name: 'Problem Solving', icon: '🧩' },
  ]

  const timeline = [
    {
      year: '2023 - 2027',
      title: 'B.Tech in Computer Science',
      institution: 'Sagar Institute of Science and Technology (SISTec), Bhopal',
      icon: GraduationCap,
    },
  ]

  const highlights = [
    { icon: Code, text: 'Led 3 Major Projects', color: 'text-neon-cyan' },
    { icon: Trophy, text: 'Multiple Hackathon Wins', color: 'text-neon-purple' },
    { icon: Rocket, text: 'AI Enthusiast', color: 'text-neon-pink' },
  ]

  return (
    <section id="about" className="relative py-20 overflow-hidden">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-orbitron font-bold mb-4">
            <span className="neon-text">About Me</span>
          </h2>
          <div className="w-24 h-1 holographic mx-auto"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="glass p-8 rounded-2xl">
              <h3 className="text-3xl font-orbitron font-bold mb-6 text-neon-cyan">
                <TypeAnimation
                  sequence={[
                    'Passionate Developer',
                    2000,
                    'Creative Problem Solver',
                    2000,
                    'Tech Innovator',
                    2000,
                  ]}
                  wrapper="span"
                  repeat={Infinity}
                />
              </h3>
              
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                I'm a Computer Science student at SISTec, Bhopal, with a passion for building innovative solutions 
                that make a difference. As a Full Stack Developer and AI Enthusiast, I specialize in creating 
                cutting-edge web applications using React.js, Django, and modern AI technologies.
              </p>

              <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                With experience leading multiple development teams, I've successfully delivered projects ranging 
                from educational portals to AI-powered platforms. My journey includes winning prestigious hackathons 
                and constantly pushing the boundaries of what's possible with technology.
              </p>

              {/* Highlights */}
              <div className="grid grid-cols-3 gap-4 mt-8">
                {highlights.map((item, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="glass p-4 rounded-lg text-center"
                  >
                    <item.icon className={`${item.color} mx-auto mb-2`} size={32} />
                    <p className="text-sm font-rajdhani">{item.text}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Education Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-8"
            >
              {timeline.map((item, index) => (
                <div key={index} className="glass p-6 rounded-2xl flex items-start gap-4">
                  <div className="bg-gradient-to-br from-neon-cyan to-neon-purple p-3 rounded-lg">
                    <item.icon size={32} />
                  </div>
                  <div>
                    <p className="text-neon-cyan font-rajdhani font-bold">{item.year}</p>
                    <h4 className="text-xl font-orbitron font-bold mt-1">{item.title}</h4>
                    <p className="text-gray-400 mt-1">{item.institution}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Skills */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h3 className="text-3xl font-orbitron font-bold mb-8 text-center">
              <span className="text-transparent bg-clip-text holographic">Expertise</span>
            </h3>

            <div className="grid grid-cols-3 md:grid-cols-6 gap-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  whileHover={{ 
                    scale: 1.1,
                    y: -10,
                    boxShadow: '0 0 30px rgba(0, 240, 255, 0.5)'
                  }}
                  className="glass p-8 rounded-2xl flex flex-col items-center justify-center cursor-pointer group text-center"
                >
                  <span className="text-5xl mb-3 group-hover:scale-110 transition-transform">
                    {skill.icon}
                  </span>
                  <span className="font-rajdhani font-bold text-sm">
                    {skill.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
