import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Mic, Volume2, MicOff } from 'lucide-react'

const VoiceAssistant = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: "नमस्ते! मैं Sumit का AI Assistant हूं। आप मुझसे बोलकर या लिखकर कुछ भी पूछ सकते हैं!",
    },
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const messagesEndRef = useRef(null)
  const recognitionRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Initialize Speech Recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = false
      recognitionRef.current.interimResults = false
      recognitionRef.current.lang = 'hi-IN' // Hindi + English support

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript
        setInputMessage(transcript)
        setIsListening(false)
      }

      recognitionRef.current.onerror = () => {
        setIsListening(false)
      }

      recognitionRef.current.onend = () => {
        setIsListening(false)
      }
    }
  }, [])

  // Sumit's portfolio context for Gemini AI
  const portfolioContext = `
You are Sumit Mewada's AI assistant. Answer questions about Sumit in a friendly, conversational way.

ABOUT SUMIT:
- Name: Sumit Mewada
- Role: Full Stack Developer & AI Enthusiast
- Education: B.Tech in Computer Science, SISTec Bhopal (2023-2027)
- Email: sumitmewwada736@gmail.com
- Phone: +91 9516706474
- Location: Bhopal, India

SKILLS:
- Languages: C++, Python, Java, JavaScript, HTML, CSS
- Frontend: React.js, Next.js, Tailwind CSS
- Backend: Django, Node.js, Express.js
- AI: OpenAI API, Google Gemini API, Eleven Labs TTS
- Databases: MongoDB, SQLite
- Tools: Git, GitHub, VS Code, Windsurf

PROJECTS:
1. Education Info Portal - React.js, Tailwind CSS (Team Lead)
2. AI PDF Analyzer - Next.js, Node.js, Google Gemini API (Adobe Hackathon, Team Lead)
3. AI Group Discussion Platform - React.js, Django, OpenAI, Eleven Labs TTS (Team Lead)

ACHIEVEMENTS:
- Winner: Aadhar Expo 2.0
- Top 6: Samadhan 2.0 (150+ teams)
- Round 1 Cleared: Adobe India Hackathon
- Finalist: Nirmad
- Part of Super-50 (SISTec × Kibotix)

INTERNSHIPS:
- Hands-on experience with React.js, Node.js, Django, Python
- Real-world project development
- Industry best practices

Keep responses SHORT (2-3 sentences max). Be friendly and helpful. Answer in the same language the user asks (Hindi or English).
`

  const speak = (text) => {
    if ('speechSynthesis' in window) {
      setIsSpeaking(true)
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.9
      utterance.pitch = 1
      utterance.volume = 1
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

  const getBotResponse = async (userMessage) => {
    try {
      // Call Gemini AI API
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=AIzaSyCGJ7o2qXF3uRv99wGmwLcaK1zbSEBVTqg`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `${portfolioContext}\n\nUser Question: ${userMessage}`
              }]
            }]
          })
        }
      )

      const data = await response.json()
      
      if (data.candidates && data.candidates[0]?.content?.parts[0]?.text) {
        return data.candidates[0].content.parts[0].text
      } else {
        return "मुझे समझने में थोड़ी दिक्कत हुई। कृपया दोबारा पूछें!"
      }
    } catch (error) {
      console.error('Gemini AI Error:', error)
      return "क्षमा करें, मुझे कुछ technical issue आ रहा है। कृपया बाद में try करें।"
    }
  }

  const handleSend = async () => {
    if (!inputMessage.trim()) return

    const userMessage = inputMessage.trim()
    setMessages([...messages, { type: 'user', text: userMessage }])
    setInputMessage('')
    setIsTyping(true)

    // Get AI response
    const botResponse = await getBotResponse(userMessage)
    setMessages(prev => [...prev, { type: 'bot', text: botResponse }])
    setIsTyping(false)
    speak(botResponse)
  }

  const toggleVoiceRecognition = () => {
    if (isListening) {
      recognitionRef.current?.stop()
      setIsListening(false)
    } else {
      if (recognitionRef.current) {
        recognitionRef.current.start()
        setIsListening(true)
      }
    }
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
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-gradient-to-br from-neon-cyan to-neon-purple rounded-full flex items-center justify-center shadow-lg"
        style={{
          boxShadow: '0 0 30px rgba(0, 240, 255, 0.5)',
        }}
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

      {/* Chat Interface */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            className="fixed bottom-28 right-8 z-50 w-96 h-[600px] glass rounded-2xl overflow-hidden flex flex-col"
            style={{
              boxShadow: '0 0 50px rgba(0, 240, 255, 0.3)',
            }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-neon-cyan to-neon-purple p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-2xl">
                  🤖
                </div>
                <div>
                  <h3 className="font-orbitron font-bold">AI Assistant</h3>
                  <p className="text-xs opacity-90">Ask me about Sumit</p>
                </div>
                {isSpeaking && (
                  <motion.button
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                    onClick={stopSpeaking}
                    className="ml-auto"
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
                        : 'glass'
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
                  <div className="glass p-3 rounded-lg">
                    <div className="flex gap-1">
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                        className="w-2 h-2 bg-neon-cyan rounded-full"
                      />
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                        className="w-2 h-2 bg-neon-cyan rounded-full"
                      />
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                        className="w-2 h-2 bg-neon-cyan rounded-full"
                      />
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
                  placeholder={isListening ? "सुन रहा हूं..." : "बोलें या लिखें..."}
                  className="flex-1 bg-black/50 border border-neon-cyan/30 rounded-lg px-4 py-2 focus:outline-none focus:border-neon-cyan transition-colors font-rajdhani text-sm"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={toggleVoiceRecognition}
                  className={`p-2 rounded-lg ${isListening ? 'bg-red-500 animate-pulse' : 'bg-gradient-to-r from-neon-purple to-neon-pink'}`}
                  title="बोलकर पूछें"
                >
                  {isListening ? <MicOff size={20} /> : <Mic size={20} />}
                </motion.button>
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
