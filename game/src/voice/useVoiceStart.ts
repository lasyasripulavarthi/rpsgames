import { useCallback, useEffect, useRef, useState } from 'react'
import {
  isSpeechRecognitionSupported,
  matchesStartPhrase,
} from './speechSupport'

type SpeechRecognitionCtor = new () => SpeechRecognition

function getSpeechRecognition(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null
  const w = window as Window & {
    SpeechRecognition?: SpeechRecognitionCtor
    webkitSpeechRecognition?: SpeechRecognitionCtor
  }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null
}

export function useVoiceStart(onStart: () => void, enabled: boolean) {
  const [listening, setListening] = useState(false)
  const [supported] = useState(isSpeechRecognitionSupported)
  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const onStartRef = useRef(onStart)
  onStartRef.current = onStart

  const stop = useCallback(() => {
    recognitionRef.current?.stop()
    setListening(false)
  }, [])

  const start = useCallback(() => {
    const Ctor = getSpeechRecognition()
    if (!Ctor || !enabled) return

    const recognition = new Ctor()
    recognition.continuous = true
    recognition.interimResults = true
    recognition.lang = 'en-US'

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const transcript = event.results[i]?.[0]?.transcript ?? ''
        if (matchesStartPhrase(transcript)) {
          stop()
          onStartRef.current()
          return
        }
      }
    }

    recognition.onerror = () => {
      setListening(false)
    }

    recognition.onend = () => {
      setListening(false)
    }

    recognitionRef.current = recognition
    try {
      recognition.start()
      setListening(true)
    } catch {
      setListening(false)
    }
  }, [enabled, stop])

  useEffect(() => {
    if (enabled && supported) {
      start()
    }
    return () => stop()
  }, [enabled, supported, start, stop])

  return { supported, listening, start, stop }
}
