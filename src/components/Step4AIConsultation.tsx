import { useState, useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useStore } from '../store/useStore'

const DOCTOR_QUESTIONS = [
  'when_started',
  'duration',
  'food_intake',
  'pain_history',
  'frequency',
  'what_worse',
  'daily_life',
  'other_symptoms',
]

export default function Step4AIConsultation() {
  const { t, i18n } = useTranslation()
  const {
    chatMessages, addChatMessage,
    doctorQuestionIndex, setDoctorQuestionIndex,
    painZones, setStep,
  } = useStore()
  const [input, setInput] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [continueMode, setContinueMode] = useState(false)
  const chatEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (chatMessages.length === 0 && painZones.length > 0) {
      const summary = painZones.map(z => `${t(z.region)}: ${t(z.type)} (${z.intensity}/10)`).join(', ')
      addChatMessage({
        id: Date.now().toString(),
        role: 'doctor',
        text: `🩺 ${t('ai_doctor')}\n\n${getGreeting()}\n\n${getDoctorIntro(summary)}`,
        timestamp: new Date().toISOString(),
      })
      setTimeout(() => askNextQuestion(), 1500)
    }
  }, [])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatMessages])

  const getGreeting = () => {
    const greetings: Record<string, string> = {
      en: "Hello! I'm your AI health assistant. I've reviewed your pain markers and I'd like to ask you a few questions to better understand your condition.",
      hi: "नमस्ते! मैं आपका AI स्वास्थ्य सहायक हूँ। मैंने आपके दर्द के चिह्न देखे हैं और आपकी स्थिति को बेहतर समझने के लिए कुछ सवाल पूछना चाहता हूँ।",
      kn: "ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ AI ಆರೋಗ್ಯ ಸಹಾಯಕ. ನಿಮ್ಮ ನೋವಿನ ಗುರುತುಗಳನ್ನು ನಾನು ಪರಿಶೀಲಿಸಿದ್ದೇನೆ ಮತ್ತು ನಿಮ್ಮ ಸ್ಥಿತಿಯನ್ನು ಚೆನ್ನಾಗಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಕೆಲವು ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಲು ಬಯಸುತ್ತೇನೆ.",
    }
    return greetings[i18n.language] || greetings.en
  }

  const getDoctorIntro = (summary: string) => {
    const intros: Record<string, string> = {
      en: `I can see you've marked these pain areas: ${summary}. Let me ask some questions.`,
      hi: `मैं देख सकता हूँ कि आपने ये दर्द क्षेत्र चिह्नित किए हैं: ${summary}। मुझे कुछ सवाल पूछने दीजिए।`,
      kn: `ನೀವು ಈ ನೋವಿನ ಪ್ರದೇಶಗಳನ್ನು ಗುರುತಿಸಿದ್ದೀರಿ ಎಂದು ನಾನು ನೋಡಬಹುದು: ${summary}. ನಾನು ಕೆಲವು ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳುತ್ತೇನೆ.`,
    }
    return intros[i18n.language] || intros.en
  }

  const askNextQuestion = () => {
    if (doctorQuestionIndex < DOCTOR_QUESTIONS.length) {
      addChatMessage({
        id: Date.now().toString(),
        role: 'doctor',
        text: `❓ ${t(DOCTOR_QUESTIONS[doctorQuestionIndex])}`,
        timestamp: new Date().toISOString(),
      })
    } else if (!continueMode) {
      addChatMessage({
        id: Date.now().toString(),
        role: 'doctor',
        text: `✅ ${t('continue_chat')}`,
        timestamp: new Date().toISOString(),
      })
      setContinueMode(true)
    }
  }

  const handleSend = () => {
    if (!input.trim()) return
    addChatMessage({
      id: Date.now().toString(),
      role: 'patient',
      text: input,
      timestamp: new Date().toISOString(),
    })
    setInput('')

    if (!continueMode) {
      setDoctorQuestionIndex(doctorQuestionIndex + 1)
      setTimeout(() => askNextQuestion(), 1000)
    } else {
      // AI response in continue mode
      setTimeout(() => {
        const responses: Record<string, string> = {
          en: "Thank you for sharing that. Based on what you've told me, I recommend consulting with a specialist. Is there anything else you'd like to discuss?",
          hi: "यह बताने के लिए धन्यवाद। आपने जो बताया उसके आधार पर, मैं एक विशेषज्ञ से परामर्श करने की सलाह देता हूँ। क्या आप कुछ और चर्चा करना चाहते हैं?",
          kn: "ಅದನ್ನು ಹಂಚಿಕೊಂಡಿದ್ದಕ್ಕೆ ಧನ್ಯವಾದಗಳು. ನೀವು ಹೇಳಿದ ಆಧಾರದ ಮೇಲೆ, ತಜ್ಞರನ್ನು ಸಂಪರ್ಕಿಸಲು ನಾನು ಶಿಫಾರಸು ಮಾಡುತ್ತೇನೆ. ಬೇರೆ ಏನಾದರೂ ಚರ್ಚಿಸಲು ಬಯಸುವಿರಾ?",
        }
        addChatMessage({
          id: Date.now().toString(),
          role: 'doctor',
          text: `🤖 ${responses[i18n.language] || responses.en}`,
          timestamp: new Date().toISOString(),
        })
      }, 1200)
    }
  }

  const handleVoice = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('Speech recognition not supported in this browser')
      return
    }
    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
    const recognition = new SpeechRecognition()
    const langMap: Record<string, string> = { en: 'en-IN', hi: 'hi-IN', kn: 'kn-IN' }
    recognition.lang = langMap[i18n.language] || 'en-IN'
    recognition.interimResults = false

    recognition.onstart = () => setIsListening(true)
    recognition.onend = () => setIsListening(false)
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript
      setInput(transcript)
    }
    recognition.start()
  }

  return (
    <div className="glass-card p-6" data-tour="ai-consultation">
      <h2 className="text-xl font-bold text-gray-800 mb-4">🤖 {t('ai_doctor')}</h2>

      {/* Chat area */}
      <div className="bg-gray-50 rounded-2xl p-4 h-96 overflow-y-auto mb-4 space-y-3">
        {chatMessages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'patient' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm whitespace-pre-wrap ${
                msg.role === 'patient'
                  ? 'bg-primary text-white rounded-br-md'
                  : 'bg-white text-gray-800 shadow-sm rounded-bl-md'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <button
          onClick={handleVoice}
          className={`px-4 py-3 rounded-xl transition ${
            isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          🎤
        </button>
        <input
          className="input-field flex-1"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder={t('type_message')}
        />
        <button onClick={handleSend} className="btn-primary">
          {t('send')} ➤
        </button>
      </div>

      {isListening && (
        <p className="text-sm text-red-500 mt-2 animate-pulse text-center">
          🎙️ {t('voice_input')}...
        </p>
      )}

      <div className="flex justify-between mt-6">
        <button onClick={() => setStep(3)} className="px-6 py-3 bg-gray-100 rounded-xl text-gray-600 font-medium">
          ← {t('back')}
        </button>
        <button onClick={() => setStep(5)} className="btn-primary">
          {t('next')} →
        </button>
      </div>
    </div>
  )
}
