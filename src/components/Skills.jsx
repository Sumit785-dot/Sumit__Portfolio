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
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: categoryIndex * 0.05 + skillIndex * 0.05 }}
                    whileHover={{ y: -8 }}
                    className="glass p-6 rounded-2xl text-center transition-transform duration-200"
                  >
                    <div className="relative z-10">
                      <motion.span
                        className="text-5xl mb-3 block"
                        whileHover={{ y: -6 }}
                        transition={{ duration: 0.2 }}
                      >
                        {skill.icon}
                      </motion.span>
                      <h4 
                        className="font-rajdhani font-bold text-lg"
                      >
                        {skill.name}
                      </h4>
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
