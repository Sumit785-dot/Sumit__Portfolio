import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const skillCategories = [
    {
      title: 'Languages',
      skills: [
        { name: 'C++', icon: '💻' },
        { name: 'Python', icon: '🐍' },
        { name: 'Java', icon: '☕' },
        { name: 'JavaScript', icon: '⚡' },
        { name: 'HTML', icon: '🌐' },
        { name: 'CSS', icon: '🎨' },
      ],
    },
    {
      title: 'Technologies & Frameworks',
      skills: [
        { name: 'React.js', icon: '⚛️' },
        { name: 'Next.js', icon: '▲'},
        { name: 'Tailwind CSS', icon: '🎨',},
        { name: 'Django', icon: '🎯', },
        { name: 'Node.js', icon: '🟢' },
        { name: 'Express.js', icon: '🚂'},
      ],
    },
    {
      title: 'Development Tools',
      skills: [
        { name: 'Git', icon: '📦' },
        { name: 'GitHub', icon: '🐙' },
        { name: 'VS Code', icon: '💙' },
        { name: 'Windsurf', icon: '🌊' },
        { name: 'MongoDB', icon: '🍃' },
        { name: 'SQLite', icon: '💾' },
        { name: 'OpenAI API', icon: '🤖' },
      ],
    },
  ]

  return (
    <section id="skills" className="relative py-20 overflow-hidden">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-orbitron font-bold mb-4">
            <span className="neon-text">Skills & Technologies</span>
          </h2>
          <div className="w-24 h-1 holographic mx-auto"></div>
        </motion.div>

        <div className="space-y-12">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
            >
              <h3 className="text-3xl font-orbitron font-bold mb-8 text-center">
                <span className="text-transparent bg-clip-text holographic">
                  {category.title}
                </span>
              </h3>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    initial={{ opacity: 0, scale: 0.3, rotateZ: -180 }}
                    animate={inView ? { opacity: 1, scale: 1, rotateZ: 0 } : {}}
                    transition={{
                      duration: 0.6,
                      delay: categoryIndex * 0.1 + skillIndex * 0.08,
                      type: "spring",
                      stiffness: 120,
                      damping: 12,
                    }}
                    whileHover={{
                      scale: 1.2,
                      y: -15,
                      rotateZ: 5,
                      boxShadow: "0 20px 40px rgba(0, 240, 255, 0.4)",
                      transition: { duration: 0.3, type: "spring", stiffness: 300 }
                    }}
                    className="glass p-6 rounded-2xl text-center cursor-pointer group relative overflow-hidden border border-transparent hover:border-neon-cyan/50 transition-all duration-300"
                  >
                    {/* Animated glow effect on hover */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-neon-cyan/20 via-neon-purple/20 to-neon-pink/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"
                    />

                    {/* Rotating border effect */}
                    <motion.div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      animate={{
                        rotate: 360,
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      style={{
                        background: "conic-gradient(from 0deg, transparent, rgba(0, 240, 255, 0.3), transparent)",
                        borderRadius: "1rem",
                      }}
                    />

                    <div className="relative z-10">
                      <motion.div
                        className="text-5xl mb-3 filter drop-shadow-lg"
                        animate={{
                          y: [0, -8, 0],
                          rotateZ: [0, 5, 0, -5, 0],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: skillIndex * 0.2,
                        }}
                        whileHover={{
                          scale: 1.3,
                          rotateZ: 360,
                          transition: { duration: 0.6 }
                        }}
                      >
                        {skill.icon}
                      </motion.div>
                      <motion.h4 
                        className="font-rajdhani font-bold text-lg group-hover:text-neon-cyan transition-colors duration-300"
                        whileHover={{ scale: 1.1 }}
                      >
                        {skill.name}
                      </motion.h4>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
