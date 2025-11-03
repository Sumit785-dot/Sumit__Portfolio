import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FileText, Award, Download } from 'lucide-react'
import { useState } from 'react'

const OfferLetters = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [selectedLetter, setSelectedLetter] = useState(null)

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
              onClick={() => setSelectedLetter(letter)}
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
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                  <div className="text-center px-4">
                    <Award className="text-neon-cyan mx-auto mb-2" size={32} />
                    <p className="text-white font-rajdhani font-bold text-lg">
                      Click to View Full Letter
                    </p>
                  </div>
                </div>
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

        {/* Lightbox for viewing full offer letter */}
        {selectedLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedLetter(null)}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-6 cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              className="max-w-4xl w-full glass rounded-2xl p-8 max-h-[90vh] overflow-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-3xl font-orbitron font-bold text-transparent bg-clip-text holographic">
                  {selectedLetter.company}
                </h3>
                <button
                  onClick={() => setSelectedLetter(null)}
                  className="text-white hover:text-neon-cyan transition-colors"
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="mb-6">
                {selectedLetter.image ? (
                  <img
                    src={selectedLetter.image}
                    alt={`${selectedLetter.company} Offer Letter`}
                    className="w-full rounded-xl object-contain bg-gray-900 max-h-[70vh]"
                  />
                ) : (
                  <div className={`w-full h-96 bg-gradient-to-br ${selectedLetter.color} rounded-xl flex items-center justify-center`}>
                    <FileText size={120} className="text-white/80" />
                  </div>
                )}
              </div>

              <div className="text-center">
                <p className="text-xl font-rajdhani text-gray-300 mb-2">
                  {selectedLetter.position}
                </p>
                <p className="text-neon-cyan font-rajdhani font-bold mb-6">
                  {selectedLetter.date}
                </p>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    const link = document.createElement('a')
                    link.href = selectedLetter.image
                    link.download = `${selectedLetter.company.replace(/\s+/g, '_')}_Offer_Letter.jpeg`
                    document.body.appendChild(link)
                    link.click()
                    document.body.removeChild(link)
                  }}
                  className="bg-gradient-to-r from-neon-cyan to-neon-purple px-8 py-3 rounded-lg font-rajdhani font-bold text-lg inline-flex items-center gap-2 cursor-pointer"
                >
                  <Download size={20} />
                  Download Offer Letter
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  )
}

export default OfferLetters
