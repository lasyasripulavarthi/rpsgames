import type { RoundResult } from '../game/gameTypes'

interface RoundResultBannerProps {
  result: RoundResult
  visible: boolean
}

const MESSAGES: Record<RoundResult, string> = {
  playerWin: 'YOU WIN THIS ROUND!',
  buddyWin: 'BUDDY WINS THIS ROUND!',
  draw: "IT'S A DRAW!",
}

const SUB_MESSAGES: Record<RoundResult, string | null> = {
  playerWin: null,
  buddyWin: null,
  draw: "LET'S GO AGAIN!",
}

export function RoundResultBanner({ result, visible }: RoundResultBannerProps) {
  if (!visible) return null

  return (
    <div className="pointer-events-none absolute inset-x-4 bottom-[12%] z-20 animate-[fadeSlideUp_0.35s_ease-out] text-center">
      <p
        className="font-black text-white drop-shadow-lg"
        style={{ fontSize: 'clamp(1.25rem, 5vw, 2rem)' }}
      >
        {MESSAGES[result]}
      </p>
      {SUB_MESSAGES[result] && (
        <p className="mt-1 text-lg font-bold text-white/90">{SUB_MESSAGES[result]}</p>
      )}
    </div>
  )
}
