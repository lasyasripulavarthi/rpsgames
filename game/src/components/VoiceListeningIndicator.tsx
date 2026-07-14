interface VoiceListeningIndicatorProps {
  listening: boolean
}

export function VoiceListeningIndicator({ listening }: VoiceListeningIndicatorProps) {
  if (!listening) return null

  return (
    <div className="flex items-center justify-center gap-2 rounded-full bg-dark-overlay px-4 py-2 text-sm font-bold text-white">
      <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-brand-green" />
      Listening for voice start…
    </div>
  )
}
