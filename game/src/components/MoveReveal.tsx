import type { Move } from '../game/gameTypes'
import { getMoveDisplayName } from '../gesture/gestureMapping'

interface MoveRevealProps {
  playerMove: Move
  buddyMove: Move
  visible: boolean
}

export function MoveReveal({ playerMove, buddyMove, visible }: MoveRevealProps) {
  if (!visible) return null

  return (
    <div className="pointer-events-none absolute inset-x-4 bottom-[22%] z-20 flex animate-[fadeSlideUp_0.35s_ease-out] flex-col items-center gap-3">
      <div className="flex w-full max-w-lg items-center justify-center gap-3">
        <div className="flex-1 rounded-2xl border-2 border-brand-green bg-dark-overlay px-4 py-3 text-center">
          <p className="text-xs font-bold uppercase text-brand-green">You</p>
          <p className="text-xl font-black text-white">
            {getMoveDisplayName(playerMove)}
          </p>
        </div>
        <span className="text-2xl font-black text-white">VS</span>
        <div className="flex-1 rounded-2xl border-2 border-citrus-orange bg-dark-overlay px-4 py-3 text-center">
          <p className="text-xs font-bold uppercase text-citrus-orange">Buddy</p>
          <p className="text-xl font-black text-white">
            {getMoveDisplayName(buddyMove)}
          </p>
        </div>
      </div>
    </div>
  )
}
