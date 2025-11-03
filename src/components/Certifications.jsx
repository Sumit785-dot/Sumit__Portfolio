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
              initial={{ opacity: 0, scale: 0, rotate: -180 }}
              animate={inView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                type: 'spring',
                stiffness: 200,
              }}
              whileHover={{
                scale: 1.15,
                rotate: [0, -5, 5, -5, 0],
                transition: { duration: 0.5 },
              }}
              className="glass rounded-2xl p-6 text-center cursor-pointer group relative overflow-hidden"
            >
              {/* Animated background */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-20 transition-opacity`}
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              />

              <div className="relative z-10">
                <motion.div
                  className="text-6xl mb-4"
                  whileHover={{ scale: 1.3, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  {cert.icon}
                </motion.div>

                <Award className="text-neon-cyan mx-auto mb-3" size={32} />

                <h3 className="font-orbitron font-bold text-lg mb-2">
                  {cert.name}
                </h3>

                <div className={`w-full h-1 bg-gradient-to-r ${cert.color} rounded-full mt-3`} />

                <motion.div
                  className="mt-3 text-xs font-rajdhani text-neon-cyan opacity-0 group-hover:opacity-100 transition-opacity"
                  initial={{ y: 10 }}
                  whileHover={{ y: 0 }}
                >
                  Certified
                </motion.div>
              </div>

              {/* Glow effect */}
              <motion.div
                className={`absolute -inset-1 bg-gradient-to-r ${cert.color} rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity -z-10`}
              />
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
