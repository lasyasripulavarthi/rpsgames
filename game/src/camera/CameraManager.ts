export type CameraErrorCode = 'denied' | 'unavailable' | 'unknown'

export interface CameraConstraints {
  facingMode?: 'user' | 'environment'
  width?: number
  height?: number
}

export class CameraManager {
  private stream: MediaStream | null = null

  async start(constraints: CameraConstraints = {}): Promise<MediaStream> {
    this.stop()

    const videoConstraints: MediaTrackConstraints = {
      facingMode: constraints.facingMode ?? 'user',
      width: constraints.width ? { ideal: constraints.width } : { ideal: 1280 },
      height: constraints.height
        ? { ideal: constraints.height }
        : { ideal: 720 },
    }

    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: videoConstraints,
        audio: false,
      })
      return this.stream
    } catch (error) {
      const err = error as DOMException
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        throw { code: 'denied' as CameraErrorCode }
      }
      if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        throw { code: 'unavailable' as CameraErrorCode }
      }
      throw { code: 'unknown' as CameraErrorCode }
    }
  }

  attachToVideo(video: HTMLVideoElement): void {
    if (!this.stream) return
    video.srcObject = this.stream
    video.playsInline = true
    video.muted = true
    void video.play()
  }

  getStream(): MediaStream | null {
    return this.stream
  }

  stop(): void {
    this.stream?.getTracks().forEach((track) => track.stop())
    this.stream = null
  }
}

export const cameraManager = new CameraManager()
