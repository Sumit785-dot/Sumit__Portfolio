import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FileText, Award, Download } from 'lucide-react'
import { useState } from 'react'

const OfferLetters = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  // Lightbox disabled per request
  // const [selectedLetter, setSelectedLetter] = useState(null)

  const offerLetters = [
    {
      company: 'Company Offer Letter 1',
      position: 'Internship/Job Position',
      date: '2025',
      image: '/images/internships/off.jpeg',
      color: 'from-green-500 to-emerald-500',
    },
    {
      company: 'Company Offer Letter 2',
      position: 'Internship/Job Position',
      date: '2025',
      image: '/images/internships/offer.jpeg',
      color: 'from-blue-500 to-cyan-500',
    },
  ]

  return (
    <section id="offer-letters" className="relative py-20 overflow-hidden">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-orbitron font-bold mb-4">
            <span className="neon-text">Offer Letters</span>
          </h2>
          <div className="w-24 h-1 holographic mx-auto"></div>
          <p className="text-gray-400 mt-4 text-lg">
            Professional opportunities and job offers
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offerLetters.map((letter, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="glass rounded-2xl overflow-hidden cursor-pointer group"
            >
              <div className="relative h-80 overflow-hidden bg-gray-900">
                {letter.image ? (
                  <img
                    src={letter.image}
                    alt={`${letter.company} Offer Letter`}
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                  />
                ) : (
                  <div className={`w-full h-full bg-gradient-to-br ${letter.color} flex items-center justify-center`}>
                    <FileText size={80} className="text-white/80" />
                  </div>
                )}
                
                {/* Removed hover overlay badges/text */}
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-orbitron font-bold mb-2 text-transparent bg-clip-text holographic">
                  {letter.company}
                </h3>
                <p className="text-gray-300 text-lg mb-2">{letter.position}</p>
                <p className="text-neon-cyan font-rajdhani font-bold">{letter.date}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox for viewing full offer letter disabled */}
      </div>
    </section>
  )
}

export default OfferLetters
