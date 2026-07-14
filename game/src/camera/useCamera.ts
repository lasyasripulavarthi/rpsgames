import { useCallback, useEffect, useRef, useState } from 'react'
import { cameraManager, type CameraErrorCode } from './CameraManager'

export interface UseCameraResult {
  videoRef: React.RefObject<HTMLVideoElement | null>
  stream: MediaStream | null
  error: CameraErrorCode | null
  isReady: boolean
  start: () => Promise<void>
  stop: () => void
}

export function useCamera(): UseCameraResult {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [error, setError] = useState<CameraErrorCode | null>(null)
  const [isReady, setIsReady] = useState(false)

  const start = useCallback(async () => {
    setError(null)
    setIsReady(false)
    try {
      const mediaStream = await cameraManager.start()
      setStream(mediaStream)
      if (videoRef.current) {
        cameraManager.attachToVideo(videoRef.current)
        await new Promise<void>((resolve) => {
          const video = videoRef.current!
          if (video.readyState >= 2) {
            resolve()
            return
          }
          video.onloadedmetadata = () => resolve()
        })
        setIsReady(true)
      }
    } catch (err) {
      const code = (err as { code: CameraErrorCode }).code ?? 'unknown'
      setError(code)
      setStream(null)
    }
  }, [])

  const stop = useCallback(() => {
    cameraManager.stop()
    setStream(null)
    setIsReady(false)
  }, [])

  useEffect(() => {
    return () => {
      cameraManager.stop()
    }
  }, [])

  useEffect(() => {
    if (stream && videoRef.current) {
      cameraManager.attachToVideo(videoRef.current)
    }
  }, [stream])

  return { videoRef, stream, error, isReady, start, stop }
}
