interface CountdownOverlayProps {
  step: number
  showGo: boolean
}

export function CountdownOverlay({ step, showGo }: CountdownOverlayProps) {
  const display = showGo ? 'GO!' : step > 0 ? String(step) : null
  if (!display) return null

  return (
    <div className="pointer-events-none absolute inset-x-0 top-[28%] z-20 flex justify-center">
      <div
        key={display}
        className="animate-[countdownPop_0.28s_ease-out] rounded-full bg-dark-overlay px-10 py-6 ring-4 ring-brand-green/50"
      >
        <span
          className="font-black text-white"
          style={{ fontSize: 'clamp(3rem, 12vw, 7rem)' }}
        >
          {display}
        </span>
      </div>
    </div>
  )
}
