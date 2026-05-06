import { useState, useRef, useEffect } from 'react'
import type { FormEvent } from 'react'
import { motion } from 'framer-motion'

interface ChatInputProps {
  onSend: (message: string) => void
  disabled?: boolean
  isFirstTime?: boolean
}

export function ChatInput({ onSend, disabled, isFirstTime }: ChatInputProps) {
  const [value, setValue] = useState('')
  const [isListening, setIsListening] = useState(false)
  const recognitionRef = useRef<any>(null)

  // Cleanup recognition on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort()
        recognitionRef.current = null
      }
    }
  }, [])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = value.trim()
    if (trimmed && !disabled) {
      onSend(trimmed)
      setValue('')
    }
  }

  const handleMicClick = () => {
    // Check for SpeechRecognition support inside handler (safe for all envs)
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition

    if (!SpeechRecognition) {
      alert('Your browser does not support Speech Recognition.')
      return
    }

    // Toggle: if currently listening, stop it
    if (isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
        recognitionRef.current = null
      }
      setIsListening(false)
      return
    }

    const recognition = new SpeechRecognition()
    recognition.lang = 'en-US'
    recognition.interimResults = false
    recognition.maxAlternatives = 1
    recognition.continuous = false

    recognition.onstart = () => setIsListening(true)

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript
      setValue((prev) => (prev ? prev + ' ' + transcript : transcript).trim())
    }

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error', event.error)
      setIsListening(false)
      recognitionRef.current = null
    }

    recognition.onend = () => {
      setIsListening(false)
      recognitionRef.current = null
    }

    recognitionRef.current = recognition
    recognition.start()
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 bg-zinc-950/50 backdrop-blur-md border-t border-zinc-800/50 flex gap-2 relative group"
    >
      <motion.div
        className="flex-1 relative flex items-center"
        animate={isFirstTime ? {
          boxShadow: [
            '0 0 0px 0px rgba(59, 130, 246, 0)',
            '0 0 20px 2px rgba(59, 130, 246, 0.3)',
            '0 0 0px 0px rgba(59, 130, 246, 0)',
          ],
        } : {}}
        transition={isFirstTime ? {
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        } : {}}
        style={{ borderRadius: '12px' }}
      >
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={isListening ? 'Listening… click 🎤 to stop' : 'Ask anything about the portfolio...'}
          disabled={disabled}
          className="w-full bg-zinc-900/80 border border-zinc-800 rounded-xl pl-4 pr-12 py-3 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all"
        />
        <button
          type="button"
          onClick={handleMicClick}
          disabled={disabled}
          className={`absolute right-3 p-1.5 rounded-lg transition-colors ${
            isListening
              ? 'text-red-500 bg-red-500/10'
              : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
          }`}
          title={isListening ? 'Stop listening' : 'Voice input'}
        >
          {isListening ? (
            <span className="relative flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 text-[10px] items-center justify-center text-white">
                🎤
              </span>
            </span>
          ) : (
            <span>🎤</span>
          )}
        </button>
      </motion.div>
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        disabled={disabled || !value.trim() || isListening}
        className="bg-blue-600 hover:bg-blue-500 disabled:bg-zinc-800 disabled:text-zinc-500 text-white rounded-xl px-5 py-3 text-sm font-semibold transition-colors shadow-lg shadow-blue-500/10"
      >
        Send
      </motion.button>
    </form>
  )
}
