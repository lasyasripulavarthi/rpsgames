import { PrimaryButton } from '../components/PrimaryButton'
import { BuddyAvatar } from '../components/BuddyAvatar'

interface BuddyWinScreenProps {
  onPlayAgain: () => void
}

export function BuddyWinScreen({ onPlayAgain }: BuddyWinScreenProps) {
  return (
    <div className="flex min-h-full flex-col items-center justify-center bg-warm-cream px-6 py-10">
      <div className="w-full max-w-lg text-center">
        <h1
          className="font-black text-citrus-orange"
          style={{ fontSize: 'clamp(2.5rem, 10vw, 4rem)' }}
        >
          BUDDY WINS!
        </h1>

        <div className="mt-6 flex justify-center">
          <BuddyAvatar state="matchLoss" />
        </div>

        <p className="mt-6 text-xl font-bold text-gray-700">Better luck next time!</p>
        <p className="mt-2 text-gray-600">Buddy had fun — ready for a rematch?</p>

        <div className="mt-10">
          <PrimaryButton variant="orange" onClick={onPlayAgain}>
            Play Again
          </PrimaryButton>
        </div>
      </div>
    </div>
  )
}
