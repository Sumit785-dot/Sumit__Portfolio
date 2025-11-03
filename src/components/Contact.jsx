import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Mail, Phone, Linkedin, Github, MapPin, Send, Copy, Check } from 'lucide-react'
import { useState } from 'react'

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const [copied, setCopied] = useState({ email: false, phone: false })
  const [formStatus, setFormStatus] = useState('')

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'sumitmewwada736@gmail.com',
      link: 'mailto:sumitmewwada736@gmail.com',
      copyable: true,
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 9516706474',
      link: 'tel:+919516706474',
      copyable: true,
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/sumit-mewadaa420',
      link: 'https://www.linkedin.com/in/sumit-mewadaa420/',
      copyable: false,
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/Sumit785-dot',
      link: 'https://github.com/Sumit785-dot',
      copyable: false,
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Bhopal, India',
      link: null,
      copyable: false,
    },
  ]

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text)
    setCopied({ ...copied, [type]: true })
    setTimeout(() => {
      setCopied({ ...copied, [type]: false })
    }, 2000)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormStatus('sending')
    
    try {
      // Using Web3Forms - Free email service
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: '89a9f062-0dea-4d88-8ace-5eb51aa92735', // Get free key from https://web3forms.com
          name: formData.name,
          email: formData.email,
          subject: formData.subject || 'New Portfolio Contact',
          message: formData.message,
          from_name: 'Portfolio Contact Form',
          to_email: 'sumitmewwada736@gmail.com'
        })
      })

      const result = await response.json()

      if (result.success) {
        setFormStatus('success')
        setFormData({ name: '', email: '', subject: '', message: '' })
        setTimeout(() => setFormStatus(''), 3000)
      } else {
        setFormStatus('error')
        setTimeout(() => setFormStatus(''), 3000)
      }
    } catch (error) {
      console.error('Error:', error)
      setFormStatus('error')
      setTimeout(() => setFormStatus(''), 3000)
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="contact" className="relative py-20 overflow-hidden">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-orbitron font-bold mb-4">
            <span className="neon-text">Get In Touch</span>
          </h2>
          <div className="w-24 h-1 holographic mx-auto"></div>
          <p className="text-gray-400 mt-4 text-lg">
            Let's collaborate on your next project
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-3xl font-orbitron font-bold mb-8">
              <span className="text-transparent bg-clip-text holographic">
                Contact Information
              </span>
            </h3>

            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  whileHover={{ scale: 1.02, x: 10 }}
                  className="glass p-6 rounded-xl flex items-center gap-4 group"
                >
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.5 }}
                    className="bg-gradient-to-br from-neon-cyan to-neon-purple p-3 rounded-lg"
                  >
                    <info.icon size={24} />
                  </motion.div>

                  <div className="flex-1">
                    <p className="text-sm text-gray-400 font-rajdhani">{info.label}</p>
                    {info.link ? (
                      <a
                        href={info.link}
                        target={info.link.startsWith('http') ? '_blank' : '_self'}
                        rel="noopener noreferrer"
                        className="text-lg font-rajdhani hover:text-neon-cyan transition-colors"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-lg font-rajdhani">{info.value}</p>
                    )}
                  </div>

                  {info.copyable && (
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleCopy(info.value, info.label.toLowerCase())}
                      className="p-2 glass rounded-lg hover:bg-neon-cyan/20 transition-colors"
                    >
                      {copied[info.label.toLowerCase()] ? (
                        <Check size={20} className="text-green-500" />
                      ) : (
                        <Copy size={20} className="text-neon-cyan" />
                      )}
                    </motion.button>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-8"
            >
              <h4 className="text-xl font-orbitron font-bold mb-4 text-neon-cyan">
                Connect on Social Media
              </h4>
              <div className="flex gap-4">
                <motion.a
                  href="https://www.linkedin.com/in/sumit-mewadaa420/"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  className="glass p-4 rounded-xl hover:bg-neon-cyan/20 transition-colors"
                >
                  <Linkedin size={32} className="text-neon-cyan" />
                </motion.a>
                <motion.a
                  href="https://github.com/Sumit785-dot"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  className="glass p-4 rounded-xl hover:bg-neon-purple/20 transition-colors"
                >
                  <Github size={32} className="text-neon-purple" />
                </motion.a>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <form onSubmit={handleSubmit} className="glass p-8 rounded-2xl">
              <h3 className="text-3xl font-orbitron font-bold mb-6">
                <span className="text-transparent bg-clip-text holographic">
                  Send a Message
                </span>
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-rajdhani font-bold mb-2 text-neon-cyan">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-black/50 border border-neon-cyan/30 rounded-lg px-4 py-3 focus:outline-none focus:border-neon-cyan transition-colors font-rajdhani"
                    placeholder="Your Name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-rajdhani font-bold mb-2 text-neon-cyan">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-black/50 border border-neon-cyan/30 rounded-lg px-4 py-3 focus:outline-none focus:border-neon-cyan transition-colors font-rajdhani"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-rajdhani font-bold mb-2 text-neon-cyan">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full bg-black/50 border border-neon-cyan/30 rounded-lg px-4 py-3 focus:outline-none focus:border-neon-cyan transition-colors font-rajdhani"
                    placeholder="What's this about?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-rajdhani font-bold mb-2 text-neon-cyan">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full bg-black/50 border border-neon-cyan/30 rounded-lg px-4 py-3 focus:outline-none focus:border-neon-cyan transition-colors font-rajdhani resize-none"
                    placeholder="Your message..."
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={formStatus === 'sending'}
                  className="w-full bg-gradient-to-r from-neon-cyan to-neon-purple py-4 rounded-lg font-rajdhani font-bold text-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {formStatus === 'sending' ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                      />
                      Sending...
                    </>
                  ) : formStatus === 'success' ? (
                    <>
                      <Check size={20} />
                      Message Sent!
                    </>
                  ) : formStatus === 'error' ? (
                    <>
                      <Send size={20} />
                      Failed - Try Again
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 1 }}
        className="container mx-auto px-6 mt-20 pt-8 border-t border-neon-cyan/20"
      >
        <p className="text-center text-gray-400 font-rajdhani">
          © 2024 Sumit Mewada. Built with React, Three.js & Tailwind CSS
        </p>
      </motion.div>
    </section>
  )
}

export default Contact
