import type { GesturePrompt } from '../game/gameTypes'

const PROMPT_MESSAGES: Record<NonNullable<GesturePrompt>, string> = {
  showHand: 'Show your hand',
  moveCloser: 'Move closer',
  keepSteady: 'Keep your hand steady',
  holdMove: 'Hold your move',
  moveNotDetected: "Move not detected. Let's try again!",
}

interface DetectionPromptProps {
  prompt: GesturePrompt
  className?: string
}

export function DetectionPrompt({ prompt, className = '' }: DetectionPromptProps) {
  if (!prompt) return null

  return (
    <div
      className={`rounded-2xl bg-dark-overlay px-5 py-3 text-center font-bold text-white shadow-lg ${className}`}
    >
      {PROMPT_MESSAGES[prompt]}
    </div>
  )
}

export function getStatusLabel(
  cameraReady: boolean,
  handDetected: boolean,
  prompt: GesturePrompt,
): string {
  if (prompt === 'holdMove') return 'Hold Your Move'
  if (handDetected) return 'Hand Detected'
  if (cameraReady) return 'Camera Ready'
  return 'Starting camera…'
}
