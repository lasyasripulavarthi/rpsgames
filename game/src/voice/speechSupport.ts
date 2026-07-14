export function isSpeechRecognitionSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)
  )
}

export const VOICE_START_PHRASES = [
  'start the game',
  'start game',
  "let's play",
  'lets play',
] as const

export function normalizePhrase(text: string): string {
  return text.toLowerCase().replace(/[^\w\s']/g, '').trim()
}

export function matchesStartPhrase(text: string): boolean {
  const normalized = normalizePhrase(text)
  return VOICE_START_PHRASES.some(
    (phrase) => normalized.includes(phrase) || phrase.includes(normalized),
  )
}
