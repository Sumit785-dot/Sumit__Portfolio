import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Briefcase, Building2, Code2, Calendar, ExternalLink, X } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import { useState } from 'react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const Internships = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [selectedImage, setSelectedImage] = useState(null)

  const internships = [
    {
      company: 'Kibotix (SISTec Collaboration)',
      role: 'Industry Project Intern',
      duration: 'Live Industry Project',
      description: 'Selected as one of the Super-50 students from SISTec to work on a live industry project sponsored by Kibotix. Gained hands-on experience in turning innovation into reality through practical implementation of cutting-edge technologies.',
      icon: Code2,
      color: 'from-orange-500 to-red-500',
      skills: ['Industry Project', 'Team Collaboration', 'Innovation', 'Problem Solving'],
      link: 'https://demo.ibotix.ai/',
      photos: [
        { url: '/images/internships/557ebf9c-7215-420c-9060-09984de33d69.jpeg', caption: 'Super-50 Team - Kibotix Project' },
      ],
    },
  ]

  // Photo Gallery Component
  const PhotoGallery = ({ internship, index }) => {
    const photoCount = internship.photos.length

    // Single photo - static display
    if (photoCount === 1) {
      const photo = internship.photos[0]
      
      return (
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
          className="relative w-full h-[500px] glass rounded-xl overflow-hidden group cursor-pointer"
          onClick={() => photo.url && setSelectedImage(photo)}
        >
          <img 
            src={photo.url || '/images/internships/placeholder.jpg'}
            alt={photo.caption}
            className="w-full h-full object-contain bg-gray-900"
            onError={(e) => {
              e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'%3E%3Crect width='800' height='600' fill='%23667eea'/%3E%3Ctext x='400' y='300' font-family='Arial' font-size='32' fill='white' text-anchor='middle'%3EKibotix Internship%3C/text%3E%3C/svg%3E"
            }}
          />

        </motion.div>
      )
    }

    // Multiple photos - carousel
    return (
      <div className="relative internship-carousel">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={16}
          slidesPerView={1.2}
          breakpoints={{
            640: {
              slidesPerView: photoCount >= 2 ? 2 : 1,
              spaceBetween: 16,
            },
            1024: {
              slidesPerView: photoCount >= 3 ? 2.5 : photoCount,
              spaceBetween: 16,
            },
          }}
          navigation={{
            nextEl: `.swiper-button-next-intern-${index}`,
            prevEl: `.swiper-button-prev-intern-${index}`,
          }}
          pagination={{
            el: `.swiper-pagination-intern-${index}`,
            clickable: true,
            dynamicBullets: true,
          }}
          autoplay={photoCount > 1 ? {
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          } : false}
          loop={photoCount > 3}
          speed={600}
          className="rounded-xl pb-10"
        >
          {internship.photos.map((photo, photoIndex) => (
            <SwiperSlide key={photoIndex}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.3 }}
                className="relative w-full h-64 glass rounded-xl overflow-hidden group cursor-pointer"
                onClick={() => photo.url && setSelectedImage(photo)}
              >
                {photo.url ? (
                  <img 
                    src={photo.url} 
                    alt={photo.caption}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className={`w-full h-full bg-gradient-to-br ${internship.color} flex flex-col items-center justify-center`}>
                    <div className="text-5xl font-orbitron font-bold text-white/80 mb-2">
                      {photo.id}
                    </div>
                    <div className="text-sm font-rajdhani text-white/70 px-4 text-center">
                      {photo.caption}
                    </div>
                  </div>
                )}

              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>

        {photoCount > 1 && (
          <>
            <div className={`swiper-button-prev-intern-${index} absolute -left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-gradient-to-r from-neon-cyan to-neon-blue rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform shadow-lg`}>
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </div>
            <div className={`swiper-button-next-intern-${index} absolute -right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-gradient-to-r from-neon-purple to-neon-pink rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform shadow-lg`}>
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
            <div className={`swiper-pagination-intern-${index} flex justify-center gap-2 mt-4`}></div>
          </>
        )}
      </div>
    )
  }

  // Content Component
  const InternshipContent = ({ internship }) => (
    <div className="flex flex-col justify-center h-full">
      <motion.div
        whileHover={{ scale: 1.05, rotate: 5 }}
        transition={{ duration: 0.3 }}
        className={`bg-gradient-to-br ${internship.color} p-4 rounded-xl inline-block w-fit mb-4`}
      >
        <internship.icon size={48} className="text-white" />
      </motion.div>
      
      <h3 className="text-3xl md:text-4xl font-orbitron font-bold mb-2 text-transparent bg-clip-text holographic">
        {internship.role}
      </h3>
      
      <div className="flex items-center gap-3 mb-4">
        <Building2 size={20} className="text-neon-cyan" />
        <span className="text-xl font-rajdhani font-bold text-neon-cyan">
          {internship.company}
        </span>
      </div>

      <div className="flex items-center gap-2 mb-4 text-gray-400">
        <Calendar size={18} />
        <span className="font-rajdhani">{internship.duration}</span>
      </div>
      
      <p className="text-gray-300 text-lg leading-relaxed mb-4">
        {internship.description}
      </p>

      <div className="mb-4">
        <h4 className="text-sm font-rajdhani font-bold text-neon-purple mb-2">
          Skills & Technologies:
        </h4>
        <div className="flex flex-wrap gap-2">
          {internship.skills.map((skill, idx) => (
            <motion.span
              key={idx}
              whileHover={{ scale: 1.1 }}
              className="text-xs bg-gradient-to-r from-neon-cyan/20 to-neon-purple/20 border border-neon-cyan/30 px-3 py-1 rounded-full font-rajdhani"
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </div>

      {internship.link && (
        <motion.a
          href={internship.link}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-neon-cyan to-neon-blue py-3 px-6 rounded-lg font-rajdhani font-bold text-white mb-4 hover:shadow-lg hover:shadow-neon-cyan/50 transition-shadow"
        >
          <ExternalLink size={20} />
          View Project Demo
        </motion.a>
      )}


    </div>
  )

  return (
    <section id="internships" className="relative py-20 overflow-hidden">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-orbitron font-bold mb-4">
            <span className="neon-text">Internship Experience</span>
          </h2>
          <div className="w-24 h-1 holographic mx-auto"></div>
          <p className="text-gray-400 mt-4 text-lg">
            Professional experience and industry exposure
          </p>
        </motion.div>

        {/* Zigzag Layout */}
        <div className="space-y-16">
          {internships.map((internship, index) => {
            const isEven = index % 2 === 0

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="glass rounded-2xl p-6 md:p-8"
              >
                {/* Desktop: Zigzag Layout */}
                <div className="hidden lg:grid lg:grid-cols-2 gap-8 items-center">
                  {isEven ? (
                    <>
                      {/* Photo Left, Content Right */}
                      <PhotoGallery internship={internship} index={index} />
                      <InternshipContent internship={internship} />
                    </>
                  ) : (
                    <>
                      {/* Content Left, Photo Right */}
                      <InternshipContent internship={internship} />
                      <PhotoGallery internship={internship} index={index} />
                    </>
                  )}
                </div>

                {/* Mobile/Tablet: Stacked Layout */}
                <div className="lg:hidden space-y-6">
                  <InternshipContent internship={internship} />
                  <PhotoGallery internship={internship} index={index} />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Image Modal/Lightbox */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 z-50 p-2 bg-gradient-to-r from-neon-cyan to-neon-purple rounded-full hover:scale-110 transition-transform"
          >
            <X size={24} className="text-white" />
          </button>
          
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
            className="relative max-w-5xl max-h-[90vh] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.url}
              alt={selectedImage.caption}
              className="w-full h-full object-contain rounded-xl"
            />
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}

export default Internships
