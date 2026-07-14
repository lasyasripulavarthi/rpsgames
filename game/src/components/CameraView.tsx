import { forwardRef } from 'react'

interface CameraViewProps {
  className?: string
}

export const CameraView = forwardRef<HTMLVideoElement, CameraViewProps>(
  function CameraView({ className = '' }, ref) {
    return (
      <video
        ref={ref}
        className={`absolute inset-0 h-full w-full object-cover ${className}`}
        style={{ transform: 'scaleX(-1)' }}
        playsInline
        muted
        autoPlay
      />
    )
  },
)
