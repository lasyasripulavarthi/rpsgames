import { PrimaryButton } from '../components/PrimaryButton'
import { VoiceListeningIndicator } from '../components/VoiceListeningIndicator'

interface WelcomeScreenProps {
  onStart: () => void
  onHelp: () => void
  voiceListening: boolean
  voiceSupported: boolean
}

export function WelcomeScreen({
  onStart,
  onHelp,
  voiceListening,
  voiceSupported,
}: WelcomeScreenProps) {
  return (
    <div className="flex min-h-full flex-col items-center justify-center bg-warm-cream px-6 py-10">
      <div className="w-full max-w-lg text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-brand-green">
          Nutri Delight
        </p>
        <h1
          className="mt-2 font-black text-brand-green"
          style={{ fontSize: 'clamp(1.75rem, 6vw, 2.75rem)' }}
        >
          Virtual Rock Paper Scissors
        </h1>
        <p className="mt-3 text-lg text-gray-700">
          Play with Buddy and win rewards!
        </p>

        <div className="mt-8 flex justify-center">
          <span className="text-7xl" role="img" aria-label="Buddy mascot">
            🍊
          </span>
        </div>

        <ul className="mt-8 space-y-2 text-left text-gray-700">
          <li className="flex items-start gap-2">
            <span className="font-bold text-brand-green">1.</span>
            Stand in front of your camera
          </li>
          <li className="flex items-start gap-2">
            <span className="font-bold text-brand-green">2.</span>
            Show Rock, Paper, or Scissors on countdown
          </li>
          <li className="flex items-start gap-2">
            <span className="font-bold text-brand-green">3.</span>
            First to 2 wins takes the match!
          </li>
        </ul>

        <div className="mt-10 flex flex-col items-center gap-4">
          <PrimaryButton onClick={onStart} className="w-full max-w-xs">
            Start the Game
          </PrimaryButton>

          {voiceSupported && (
            <VoiceListeningIndicator listening={voiceListening} />
          )}

          <button
            type="button"
            onClick={onHelp}
            className="text-sm font-bold text-brand-green underline-offset-2 hover:underline"
          >
            How to play &amp; voice help
          </button>
        </div>
      </div>
    </div>
  )
}
