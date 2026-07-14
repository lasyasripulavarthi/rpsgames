import type { ErrorCode } from '../game/gameTypes'
import { PrimaryButton } from './PrimaryButton'

interface CameraErrorProps {
  errorCode: ErrorCode | null
  onRetry: () => void
  onBack: () => void
}

const MESSAGES: Record<ErrorCode, { title: string; body: string }> = {
  cameraDenied: {
    title: 'Camera access needed',
    body: 'We need your camera so Buddy can see your Rock, Paper, Scissors moves. Please allow camera access and try again.',
  },
  cameraUnavailable: {
    title: 'Camera unavailable',
    body: 'No camera was found or it may be in use by another app. Check your device and try again.',
  },
  modelLoadFailed: {
    title: 'Setup issue',
    body: 'The gesture recognition model could not load. Check your connection and try again.',
  },
  unknown: {
    title: 'Something went wrong',
    body: 'Please try again or use a different browser.',
  },
}

export function CameraError({ errorCode, onRetry, onBack }: CameraErrorProps) {
  if (!errorCode) return null

  const msg = MESSAGES[errorCode]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6">
      <div className="max-w-md rounded-3xl bg-warm-cream p-8 text-center shadow-2xl">
        <h2 className="text-2xl font-black text-brand-green">{msg.title}</h2>
        <p className="mt-4 text-gray-700">{msg.body}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <PrimaryButton onClick={onRetry}>Try Again</PrimaryButton>
          <PrimaryButton variant="cream" onClick={onBack}>
            Back
          </PrimaryButton>
        </div>
      </div>
    </div>
  )
}
