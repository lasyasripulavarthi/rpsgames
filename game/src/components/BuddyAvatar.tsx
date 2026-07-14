import type { BuddyState } from '../avatar/avatarTypes'
import { buddyStateEmoji, buddyStateLabel } from '../avatar/avatarTypes'

interface BuddyAvatarProps {
  state: BuddyState
  className?: string
}

export function BuddyAvatar({ state, className = '' }: BuddyAvatarProps) {
  return (
    <div
      className={`flex flex-col items-center gap-2 transition-transform duration-300 ${className}`}
      aria-label={`Buddy: ${buddyStateLabel[state]}`}
    >
      <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-citrus-orange bg-warm-cream shadow-xl sm:h-36 sm:w-36">
        <span className="text-5xl sm:text-6xl" role="img" aria-hidden>
          {buddyStateEmoji[state]}
        </span>
      </div>
      <span className="rounded-full bg-dark-overlay px-3 py-1 text-sm font-bold text-white">
        BUDDY
      </span>
    </div>
  )
}
