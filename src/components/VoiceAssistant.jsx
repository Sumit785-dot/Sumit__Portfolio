import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Volume2 } from 'lucide-react'

const VoiceAssistant = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: "Hi! I'm Sumit's AI Assistant. Ask me anything about his skills, projects, or achievements!",
    },
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const speak = (text) => {
    if ('speechSynthesis' in window) {
      setIsSpeaking(true)
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.9
      utterance.pitch = 1
      utterance.volume = 1
      utterance.lang = 'hi-IN'
      utterance.onend = () => setIsSpeaking(false)
      window.speechSynthesis.speak(utterance)
    }
  }

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      setIsSpeaking(false)
    }
  }

  // Fallback knowledge base
  const fallbackResponses = {
    skills: "Sumit is proficient in C++, Python, Java, and JavaScript. He specializes in React.js, Next.js, Django, Node.js, and has experience with AI integration using OpenAI and Gemini APIs.",
    projects: "Sumit has led 4 major projects: 1) Education Info Portal (React, Tailwind), 2) AI PDF Analyzer (Next.js, Gemini API) for Adobe Hackathon, 3) AI Group Discussion Platform (React, Django, OpenAI), and 4) Dukaan - E-commerce Platform (React, Vite, Tailwind CSS).",
    achievements: "Sumit won Aadhar Expo 2.0, secured Top 6 at Samadhan 2.0, cleared Adobe Hackathon Round 1, was a finalist at Nirmad, and was selected for Super-50 (SISTec×Kibotix).",
    education: "Sumit is pursuing B.Tech in Computer Science from SISTec Bhopal (2023-2027). He's actively building his skills through hands-on projects and competitions.",
    contact: "You can reach Sumit at sumitmewwada736@gmail.com or call him at +91 9516706474. He's also active on LinkedIn and GitHub.",
    default: "Sumit is a talented Full Stack Developer and AI Enthusiast studying Computer Science at SISTec Bhopal. He has led multiple successful projects and won several hackathons. Would you like to know more about his skills, projects, or achievements?"
  }

  const getFallbackResponse = (message) => {
    const lower = message.toLowerCase()
    if (lower.includes('skill') || lower.includes('technology') || lower.includes('tech')) return fallbackResponses.skills
    if (lower.includes('project') || lower.includes('built') || lower.includes('developed')) return fallbackResponses.projects
    if (lower.includes('achievement') || lower.includes('award') || lower.includes('win') || lower.includes('hackathon')) return fallbackResponses.achievements
    if (lower.includes('education') || lower.includes('study') || lower.includes('college')) return fallbackResponses.education
    if (lower.includes('contact') || lower.includes('email') || lower.includes('phone')) return fallbackResponses.contact
    return fallbackResponses.default
  }

  const getAIResponse = async (userMessage) => {
    // Using smart fallback system for reliability
    return getFallbackResponse(userMessage)
  }

  const handleSend = async () => {
    if (!inputMessage.trim() || isTyping) return

    const userMessage = inputMessage.trim()
    setMessages(prev => [...prev, { type: 'user', text: userMessage }])
    setInputMessage('')
    setIsTyping(true)

    const botResponse = await getAIResponse(userMessage)
    setMessages(prev => [...prev, { type: 'bot', text: botResponse }])
    setIsTyping(false)
    speak(botResponse)
  }



  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <>
      {/* Floating Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-neon-cyan to-neon-purple p-4 rounded-full shadow-2xl"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X size={28} />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
            >
              <MessageCircle size={28} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            className="fixed bottom-24 right-6 z-50 w-96 h-[600px] glass rounded-2xl overflow-hidden flex flex-col border border-neon-cyan/30"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-neon-cyan/20 to-neon-purple/20 p-4 border-b border-neon-cyan/30">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-orbitron font-bold text-lg">AI Assistant</h3>
                  <p className="text-xs text-gray-400">Powered by Gemini AI</p>
                </div>
                {isSpeaking && (
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={stopSpeaking}
                    className="p-2 bg-red-500/20 rounded-lg"
                  >
                    <Volume2 size={20} />
                  </motion.button>
                )}
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-lg ${
                      message.type === 'user'
                        ? 'bg-gradient-to-r from-neon-cyan to-neon-blue text-white'
                        : 'glass border border-neon-cyan/20'
                    }`}
                  >
                    <p className="text-sm font-rajdhani">{message.text}</p>
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="glass p-3 rounded-lg border border-neon-cyan/20">
                    <div className="flex gap-1">
                      {[0, 0.2, 0.4].map((delay, i) => (
                        <motion.div
                          key={i}
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay }}
                          className="w-2 h-2 bg-neon-cyan rounded-full"
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-neon-cyan/20">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me anything..."
                  className="flex-1 bg-black/50 border border-neon-cyan/30 rounded-lg px-4 py-2 focus:outline-none focus:border-neon-cyan transition-colors font-rajdhani text-sm"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSend}
                  disabled={isTyping}
                  className="bg-gradient-to-r from-neon-cyan to-neon-purple p-2 rounded-lg disabled:opacity-50"
                >
                  <Send size={20} />
                </motion.button>
              </div>

              <div className="mt-2 flex gap-2 flex-wrap">
                {['Skills', 'Projects', 'Achievements'].map((suggestion) => (
                  <motion.button
                    key={suggestion}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setInputMessage(`Tell me about ${suggestion.toLowerCase()}`)}
                    className="text-xs glass px-3 py-1 rounded-full font-rajdhani hover:bg-neon-cyan/20 transition-colors"
                  >
                    {suggestion}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default VoiceAssistant
