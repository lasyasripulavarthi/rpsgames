import { PrimaryButton } from '../components/PrimaryButton'
import { BuddyAvatar } from '../components/BuddyAvatar'

interface PlayerWinScreenProps {
  onPlayAgain: () => void
}

export function PlayerWinScreen({ onPlayAgain }: PlayerWinScreenProps) {
  return (
    <div className="flex min-h-full flex-col items-center justify-center bg-warm-cream px-6 py-10">
      <div className="w-full max-w-lg text-center">
        <h1
          className="font-black text-brand-green"
          style={{ fontSize: 'clamp(2.5rem, 10vw, 4rem)' }}
        >
          YOU WIN!
        </h1>

        <div className="mt-6 flex justify-center">
          <BuddyAvatar state="matchWin" />
        </div>

        <div className="mt-8 rounded-3xl border-4 border-dashed border-citrus-orange bg-white px-6 py-8 shadow-inner">
          <p className="text-xl font-black text-citrus-orange">YOU WON A REWARD!</p>
          <p className="mt-2 text-gray-600">
            Reward details coming soon — ask staff for more info.
          </p>
        </div>

        <div className="mt-10">
          <PrimaryButton onClick={onPlayAgain}>Play Again</PrimaryButton>
        </div>
      </div>

      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            className="absolute animate-bounce text-2xl opacity-70"
            style={{
              left: `${(i * 17) % 100}%`,
              top: `${(i * 23) % 80}%`,
              animationDelay: `${i * 0.15}s`,
            }}
          >
            {['🍊', '🍋', '🥝', '✨'][i % 4]}
          </span>
        ))}
      </div>
    </div>
  )
}
