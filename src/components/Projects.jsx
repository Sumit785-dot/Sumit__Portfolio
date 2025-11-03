import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ExternalLink, Github, Code2 } from 'lucide-react'
import { useState } from 'react'

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [flippedCard, setFlippedCard] = useState(null)

  const projects = [
    {
      title: 'AI Group Discussion Platform',
      role: 'Team Lead',
      description: 'An innovative platform for AI-powered group discussions. Features real-time collaboration, AI moderation, text-to-speech capabilities, and intelligent topic suggestions.',
      techStack: ['React.js', 'Tailwind CSS', 'Django', 'Python', 'OpenAI', 'Eleven Labs TTS', 'SQLite'],
      liveLink: 'https://hackathon-samadhan-2k25.onrender.com/',
      githubLink: null,
      gradient: 'from-neon-blue to-neon-purple',
    },
    {
      title: 'AI PDF Analyzer',
      role: 'Team Lead - Adobe Hackathon',
      description: 'An intelligent PDF analysis tool built for Adobe Hackathon. Uses Google Gemini API to extract insights, summarize content, and answer questions about PDF documents.',
      techStack: ['Next.js', 'Node.js', 'Express.js', 'Google Gemini API', 'MongoDB'],
      liveLink: null,
      githubLink: 'https://github.com/Sumit785-dot/adobe-hackathon-2025',
      gradient: 'from-neon-purple to-neon-pink',
    },
    {
      title: 'Dukan_Wala',
      role: 'Team Lead',
      description: 'PLACEHOLDER - Please provide project description',
      techStack: ['Tech1', 'Tech2', 'Tech3'],
      liveLink: null,
      githubLink: 'https://github.com/Sumit785-dot/Dukan__Wala',
      gradient: 'from-neon-pink to-neon-cyan',
    },
    {
      title: 'Education Info Portal',
      role: 'Team Lead',
      description: 'A comprehensive educational portal providing information and resources for students. Features include course catalogs, student dashboards, and interactive learning modules.',
      techStack: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS'],
      liveLink: 'https://education-karma-tech.netlify.app/',
      githubLink: '#',
      gradient: 'from-neon-cyan to-neon-blue',
    },
  ]

  return (
    <section id="projects" className="relative py-20 overflow-hidden">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-orbitron font-bold mb-4">
            <span className="neon-text">Featured Projects</span>
          </h2>
          <div className="w-24 h-1 holographic mx-auto"></div>
          <p className="text-gray-400 mt-4 text-lg">
            Leading innovative solutions from concept to deployment
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ 
                y: -10,
                boxShadow: '0 20px 40px rgba(0, 240, 255, 0.3)'
              }}
              className="cursor-pointer"
              onClick={() => project.liveLink && window.open(project.liveLink, '_blank')}
            >
              <div className="relative h-[500px] glass rounded-2xl p-6 overflow-hidden">
                  <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${project.gradient}`} />
                  
                  <div className="flex items-center justify-between mb-4">
                    <Code2 className="text-neon-cyan" size={32} />
                    <span className="text-xs font-rajdhani font-bold text-neon-purple bg-neon-purple/20 px-3 py-1 rounded-full">
                      {project.role}
                    </span>
                  </div>

                  <h3 className="text-2xl font-orbitron font-bold mb-4">
                    {project.title}
                  </h3>

                  <p className="text-gray-300 mb-6 line-clamp-4">
                    {project.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="text-sm font-rajdhani font-bold text-neon-cyan mb-3">
                      Tech Stack:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech, techIndex) => (
                        <motion.span
                          key={techIndex}
                          whileHover={{ scale: 1.1 }}
                          className="text-xs bg-gradient-to-r from-neon-cyan/20 to-neon-purple/20 border border-neon-cyan/30 px-3 py-1 rounded-full font-rajdhani"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  <div className="absolute bottom-6 left-6 right-6 flex gap-3">
                    {project.liveLink && (
                      <motion.a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 bg-gradient-to-r from-neon-cyan to-neon-blue py-2 px-4 rounded-lg font-rajdhani font-bold text-center flex items-center justify-center gap-2"
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </motion.a>
                    )}
                    {project.githubLink && (
                      <motion.a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 glass border-2 border-neon-purple py-2 px-4 rounded-lg font-rajdhani font-bold text-center flex items-center justify-center gap-2"
                      >
                        <Github size={16} />
                        GitHub
                      </motion.a>
                    )}
                  </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
