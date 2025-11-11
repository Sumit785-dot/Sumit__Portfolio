import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award } from 'lucide-react'

const Certifications = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const certifications = [
    { name: 'HTML', color: 'from-orange-500 to-red-500', icon: '🌐' },
    { name: 'CSS', color: 'from-blue-500 to-cyan-500', icon: '🎨' },
    { name: 'JavaScript', color: 'from-yellow-400 to-yellow-600', icon: '⚡' },
    { name: 'C++', color: 'from-blue-600 to-purple-600', icon: '💻' },
    { name: 'Python', color: 'from-green-500 to-blue-500', icon: '🐍' },
    { name: 'Django', color: 'from-green-600 to-teal-600', icon: '🎯' },
  ]

  return (
    <section id="certifications" className="relative py-20 overflow-hidden">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-orbitron font-bold mb-4">
            <span className="neon-text">Certifications</span>
          </h2>
          <div className="w-24 h-1 holographic mx-auto"></div>
          <p className="text-gray-400 mt-4 text-lg">
            Validated skills and expertise
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -8 }}
              className="glass rounded-2xl p-6 text-center transition-transform duration-200"
            >
              <motion.span
                className="text-6xl mb-4 block"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.2 }}
              >
                {cert.icon}
              </motion.span>

              <Award className="text-neon-cyan mx-auto mb-3" size={32} />

              <h3 className="font-orbitron font-bold text-lg mb-2">
                {cert.name}
              </h3>

              <div className={`w-full h-1 bg-gradient-to-r ${cert.color} rounded-full mt-3`} />

              <p className="mt-3 text-xs font-rajdhani text-neon-cyan">
                Certified
              </p>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-400 text-lg">
            Continuously learning and expanding skill set with industry-recognized certifications
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default Certifications
