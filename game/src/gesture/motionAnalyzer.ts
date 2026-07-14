export interface LandmarkPoint {
  x: number
  y: number
  z?: number
}

export class MotionAnalyzer {
  private previous: LandmarkPoint[] | null = null

  reset(): void {
    this.previous = null
  }

  /** Returns normalized average displacement; higher = more motion */
  analyze(landmarks: LandmarkPoint[]): number {
    if (!this.previous || this.previous.length !== landmarks.length) {
      this.previous = landmarks.map((l) => ({ ...l }))
      return 0
    }

    let total = 0
    for (let i = 0; i < landmarks.length; i += 1) {
      const dx = landmarks[i]!.x - this.previous[i]!.x
      const dy = landmarks[i]!.y - this.previous[i]!.y
      total += Math.sqrt(dx * dx + dy * dy)
    }

    this.previous = landmarks.map((l) => ({ ...l }))
    return total / landmarks.length
  }
}

export function estimateHandSize(landmarks: LandmarkPoint[]): number {
  if (landmarks.length < 2) return 0
  const xs = landmarks.map((l) => l.x)
  const ys = landmarks.map((l) => l.y)
  const width = Math.max(...xs) - Math.min(...xs)
  const height = Math.max(...ys) - Math.min(...ys)
  return Math.max(width, height)
}
