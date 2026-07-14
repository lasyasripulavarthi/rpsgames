import { VOICE_START_PHRASES } from '../voice/speechSupport'
import { PrimaryButton } from './PrimaryButton'

interface HelpPanelProps {
  open: boolean
  onClose: () => void
}

export function HelpPanel({ open, onClose }: HelpPanelProps) {
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 sm:items-center"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="help-title"
    >
      <div
        className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-warm-cream p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="help-title" className="text-2xl font-black text-brand-green">
          How to Play
        </h2>

        <section className="mt-4">
          <h3 className="font-bold text-citrus-orange">Rules</h3>
          <ul className="mt-2 list-inside list-disc space-y-1 text-gray-700">
            <li>First to 2 wins takes the match</li>
            <li>Rock beats Scissors, Scissors beats Paper, Paper beats Rock</li>
            <li>Draws replay with no score change</li>
          </ul>
        </section>

        <section className="mt-4">
          <h3 className="font-bold text-citrus-orange">Gestures</h3>
          <ul className="mt-2 list-inside list-disc space-y-1 text-gray-700">
            <li>Rock — closed fist</li>
            <li>Paper — open palm</li>
            <li>Scissors — index and middle fingers extended</li>
          </ul>
        </section>

        <section className="mt-4">
          <h3 className="font-bold text-citrus-orange">Voice Start</h3>
          <p className="mt-1 text-gray-700">
            On supported browsers, say one of these phrases:
          </p>
          <ul className="mt-2 list-inside list-disc text-gray-700">
            {VOICE_START_PHRASES.map((phrase) => (
              <li key={phrase}>&ldquo;{phrase}&rdquo;</li>
            ))}
          </ul>
          <p className="mt-2 text-sm text-gray-600">
            Manual Start Game always works — no microphone required.
          </p>
        </section>

        <section className="mt-4">
          <h3 className="font-bold text-citrus-orange">Tips</h3>
          <p className="mt-1 text-gray-700">
            Stand in good lighting and keep your hand visible in the camera frame.
          </p>
        </section>

        <div className="mt-6 flex justify-center">
          <PrimaryButton onClick={onClose}>Got it</PrimaryButton>
        </div>
      </div>
    </div>
  )
}
