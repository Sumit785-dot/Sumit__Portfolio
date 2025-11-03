import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Trophy, Award, Star, Medal, ArrowRight, X } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import { useState } from 'react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const Achievements = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [selectedImage, setSelectedImage] = useState(null)

  const achievements = [
    {
      title: 'Part of Super-50',
      description: 'Successfully cleared a rigorous 3-round selection process to be chosen as one of the Super-50 students from SISTec for an exclusive industry collaboration with Kibotix. Round 1 was an intensive coding test featuring 50 challenging questions across multiple programming languages including Python, Java, C, and C++, testing comprehensive programming knowledge and problem-solving speed. Round 2 focused on advanced problem-solving abilities, where candidates had to demonstrate analytical thinking and innovative approaches to complex technical challenges. The final Round 3 was a technical interview that evaluated not just coding skills but also communication, project understanding, and industry readiness. Being selected among the top 50 from hundreds of applicants was a proud moment that opened doors to real-world industry experience and professional growth.',
      icon: Star,
      color: 'from-purple-500 to-indigo-600',
      photos: [
        { url: '/images/internships/super1.jpeg', caption: 'Super-50 Selection - Round 2: Problem Solving' },
        { url: '/images/internships/ssuper.jpeg', caption: 'Super-50 Team - Kibotix Industry Project' },
      ],
    },
    {
      title: 'Winner - Aadhar Expo 2.0',
      description: 'My first hackathon victory! Secured 1st place at Aadhar Expo 2.0 by developing an innovative technology solution that impressed the judges. This achievement marked the beginning of my competitive coding journey, where I learned the importance of teamwork, quick problem-solving, and presenting ideas effectively. The experience of competing against talented developers and emerging victorious boosted my confidence and motivated me to participate in more hackathons. It was a proud moment that validated my technical skills and creative thinking.',
      icon: Trophy,
      color: 'from-yellow-400 to-orange-500',
      photos: [
        { url: '/images/internships/ahader3.jpeg', caption: 'Winner Moment' },
        { url: '/images/internships/ahar2.jpeg', caption: 'Award Ceremony' },
        { url: '/images/internships/adhar.jpeg', caption: 'Team Celebration' },
        { url: '/images/internships/ahaer4.jpeg', caption: 'Certificate & Recognition' },
      ],
    },
    {
      title: 'Top 6 Team - Samadhan 2.0',
      description: 'An incredible journey through two challenging rounds! In Round 1, our team was selected from 150 competing teams, showcasing our innovative approach and technical expertise. Moving to Round 2, we competed against 100 teams from different states across India and emerged as one of the best performers. This achievement demonstrated our ability to solve complex problems under pressure, work effectively as a team, and present our solutions convincingly. Being recognized among the top 6 teams at a state-level competition was a testament to our dedication and problem-solving skills.',
      icon: Award,
      color: 'from-neon-cyan to-neon-blue',
      photos: [
        { url: '/images/internships/sama1.jpeg', caption: 'Round 1 - Selected from 150 Teams' },
        { url: '/images/internships/sama2.jpeg', caption: 'Round 2 - Best Performer among 100 Teams' },
        { url: '/images/internships/sama3.jpeg', caption: 'Hackathon ID Card' },
      ],
    },
    {
      title: 'Adobe India Hackathon - Top 3 Team',
      description: 'Proud to be part of the Top 3 teams in Adobe India Hackathon Round 1! We tackled a challenging real-world problem presented by Adobe, which required deep technical understanding and innovative thinking. Despite the complexity of the problem statement, our team successfully developed a comprehensive solution using our AI PDF Analyzer project. The experience of working on Adobe\'s actual business challenges gave us invaluable industry exposure and taught us how to approach complex problems systematically. This achievement validated our ability to deliver practical solutions to enterprise-level challenges and compete at a national level.',
      icon: Star,
      color: 'from-red-500 to-pink-500',
      photos: [
        { url: '/images/internships/adobe.jpeg', caption: 'Adobe India Hackathon - Round 1 Cleared' },
      ],
    },
    {
      title: 'Smart India Hackathon (SIH)',
      description: 'Participated in the prestigious Smart India Hackathon (SIH), one of India\'s biggest hackathon initiatives. Competed at the college level, representing our institution in this national-level competition organized by the Government of India. SIH brings together the brightest minds from across the country to solve real-world problems faced by various ministries and organizations. This experience provided invaluable exposure to working on large-scale problem statements, collaborating with diverse teams, and developing innovative solutions under time constraints. Being part of SIH was a significant milestone in my competitive coding journey, enhancing my technical skills and understanding of how technology can drive social impact.',
      icon: Trophy,
      color: 'from-green-500 to-emerald-600',
      photos: [
        { url: '/images/internships/sih.jpeg', caption: 'Smart India Hackathon - College Level Participation' },
      ],
    },
    {
      title: 'Nirmad - Best Performer',
      description: 'A remarkable three-stage journey at Nirmad! Started with over 200 participants in Round 1, where our team secured a position in the Top 50 through innovative problem-solving. Advanced to Round 2 and made it to the Top 10, competing against the best teams. In the final round, we emerged as the Best Performers, showcasing our technical expertise, teamwork, and ability to deliver under pressure. This achievement highlighted our consistent performance across all rounds and our capability to excel in competitive environments.',
      icon: Medal,
      color: 'from-neon-purple to-neon-pink',
      photos: [
        { 
          url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'%3E%3Cdefs%3E%3ClinearGradient id='nirmalGrad' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%238b5cf6;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23ec4899;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='600' fill='url(%23nirmalGrad)'/%3E%3Ctext x='400' y='100' font-family='Arial, sans-serif' font-size='56' font-weight='bold' fill='white' text-anchor='middle'%3ENIRMAD%3C/text%3E%3Ctext x='400' y='160' font-family='Arial, sans-serif' font-size='36' font-weight='bold' fill='%23fbbf24' text-anchor='middle'%3EBEST PERFORMER%3C/text%3E%3Crect x='100' y='200' width='600' height='280' fill='white' opacity='0.15' rx='20'/%3E%3Ctext x='400' y='250' font-family='Arial, sans-serif' font-size='28' font-weight='bold' fill='white' text-anchor='middle'%3E3-Stage Journey%3C/text%3E%3Ctext x='400' y='300' font-family='Arial, sans-serif' font-size='24' fill='%23fbbf24' text-anchor='middle'%3E🎯 Round 1: Top 50 / 200+ Participants%3C/text%3E%3Ctext x='400' y='350' font-family='Arial, sans-serif' font-size='24' fill='%2310b981' text-anchor='middle'%3E🚀 Round 2: Advanced to Top 10%3C/text%3E%3Ctext x='400' y='400' font-family='Arial, sans-serif' font-size='24' fill='%23fbbf24' text-anchor='middle'%3E🏆 Final: Best Performers%3C/text%3E%3Ctext x='400' y='460' font-family='Arial, sans-serif' font-size='20' fill='white' text-anchor='middle'%3ETechnical Excellence • Teamwork • Innovation%3C/text%3E%3Ctext x='400' y='550' font-family='Arial, sans-serif' font-size='32' font-weight='bold' fill='white' text-anchor='middle'%3E⭐ CHAMPION PERFORMANCE ⭐%3C/text%3E%3C/svg%3E",
          caption: 'Nirmad - Best Performer' 
        },
      ],
    },
  ]

  // Photo Gallery Component - handles 1 to unlimited photos
  const PhotoGallery = ({ achievement, index }) => {
    const photoCount = achievement.photos.length

    // Single photo - static display with zoom
    if (photoCount === 1) {
      const photo = achievement.photos[0]
      return (
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
          className="relative w-full h-96 glass rounded-xl overflow-hidden group cursor-pointer"
          onClick={() => photo.url && setSelectedImage(photo)}
        >
          {photo.url ? (
            <img 
              src={photo.url} 
              alt={photo.caption}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = 'none'
                e.target.nextSibling.style.display = 'flex'
              }}
            />
          ) : null}
          <div className={`w-full h-full bg-gradient-to-br ${achievement.color} flex flex-col items-center justify-center ${photo.url ? 'hidden' : ''}`}>
            <div className="text-6xl font-orbitron font-bold text-white/80 mb-3">
              {photo.id || '📸'}
            </div>
            <div className="text-lg font-rajdhani text-white/70 px-6 text-center">
              {photo.caption}
            </div>
          </div>

        </motion.div>
      )
    }

    // Multiple photos - carousel
    return (
      <div className="relative achievement-carousel">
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
            nextEl: `.swiper-button-next-${index}`,
            prevEl: `.swiper-button-prev-${index}`,
          }}
          pagination={{
            el: `.swiper-pagination-${index}`,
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
          {achievement.photos.map((photo, photoIndex) => (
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
                  <div className={`w-full h-full bg-gradient-to-br ${achievement.color} flex flex-col items-center justify-center`}>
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
            <div className={`swiper-button-prev-${index} absolute -left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-gradient-to-r from-neon-cyan to-neon-blue rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform shadow-lg`}>
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </div>
            <div className={`swiper-button-next-${index} absolute -right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-gradient-to-r from-neon-purple to-neon-pink rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform shadow-lg`}>
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
            <div className={`swiper-pagination-${index} flex justify-center gap-2 mt-4`}></div>
          </>
        )}
      </div>
    )
  }

  // Content Component
  const AchievementContent = ({ achievement }) => (
    <div className="flex flex-col justify-center h-full">
      <motion.div
        whileHover={{ scale: 1.05, rotate: 5 }}
        transition={{ duration: 0.3 }}
        className={`bg-gradient-to-br ${achievement.color} p-4 rounded-xl inline-block w-fit mb-4`}
      >
        <achievement.icon size={48} className="text-white" />
      </motion.div>
      
      <h3 className="text-3xl md:text-4xl font-orbitron font-bold mb-4 text-transparent bg-clip-text holographic">
        {achievement.title}
      </h3>
      
      <p className="text-gray-300 text-lg leading-relaxed mb-4">
        {achievement.description}
      </p>


    </div>
  )

  return (
    <section id="achievements" className="relative py-20 overflow-hidden">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-orbitron font-bold mb-4">
            <span className="neon-text">Achievements</span>
          </h2>
          <div className="w-24 h-1 holographic mx-auto"></div>
          <p className="text-gray-400 mt-4 text-lg">
            Recognition and awards for innovation and excellence
          </p>
        </motion.div>

        {/* Zigzag Layout */}
        <div className="space-y-16">
          {achievements.map((achievement, index) => {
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
                      <PhotoGallery achievement={achievement} index={index} />
                      <AchievementContent achievement={achievement} />
                    </>
                  ) : (
                    <>
                      {/* Content Left, Photo Right */}
                      <AchievementContent achievement={achievement} />
                      <PhotoGallery achievement={achievement} index={index} />
                    </>
                  )}
                </div>

                {/* Mobile/Tablet: Stacked Layout */}
                <div className="lg:hidden space-y-6">
                  <AchievementContent achievement={achievement} />
                  <PhotoGallery achievement={achievement} index={index} />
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

export default Achievements
