interface ScoreHUDProps {
  playerScore: number
  buddyScore: number
  roundNumber: number
}

export function ScoreHUD({ playerScore, buddyScore, roundNumber }: ScoreHUDProps) {
  return (
    <div className="flex w-full items-center justify-between gap-4 px-4 py-3">
      <div className="flex flex-col items-center rounded-2xl bg-dark-overlay px-4 py-2 min-w-[80px]">
        <span className="text-xs font-bold uppercase text-white/80">You</span>
        <span className="text-3xl font-black text-brand-green">{playerScore}</span>
      </div>

      <div className="flex flex-col items-center rounded-2xl bg-dark-overlay px-4 py-2">
        <span className="text-xs font-bold uppercase text-white/80">Round</span>
        <span className="text-2xl font-black text-white">{roundNumber || 1}</span>
      </div>

      <div className="flex flex-col items-center rounded-2xl bg-dark-overlay px-4 py-2 min-w-[80px]">
        <span className="text-xs font-bold uppercase text-white/80">Buddy</span>
        <span className="text-3xl font-black text-citrus-orange">{buddyScore}</span>
      </div>
    </div>
  )
}
