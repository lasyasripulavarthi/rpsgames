import {
  FilesetResolver,
  GestureRecognizer,
  type GestureRecognizerResult,
} from '@mediapipe/tasks-vision'
import { gestureConfig } from './gestureConfig'
import type { RawGestureResult } from './gestureTypes'

let instance: GestureRecognizer | null = null
let loading: Promise<GestureRecognizer> | null = null

export async function getGestureRecognizer(): Promise<GestureRecognizer> {
  if (instance) return instance
  if (loading) return loading

  loading = (async () => {
    const vision = await FilesetResolver.forVisionTasks(
      gestureConfig.mediapipeWasmPath,
    )
    instance = await GestureRecognizer.createFromOptions(vision, {
      baseOptions: {
        modelAssetPath: gestureConfig.modelAssetPath,
      },
      runningMode: 'VIDEO',
      numHands: 1,
    })
    return instance
  })()

  return loading
}

export function parseGestureResult(
  result: GestureRecognizerResult,
): RawGestureResult | null {
  if (!result.gestures.length || !result.gestures[0]?.length) return null

  const top = result.gestures[0][0]
  if (!top) return null

  const landmarks = result.landmarks[0]
  if (!landmarks) return null

  return {
    label: top.categoryName,
    confidence: top.score,
    landmarks: landmarks.map((l) => ({ x: l.x, y: l.y, z: l.z })),
  }
}

export function disposeGestureRecognizer(): void {
  instance?.close()
  instance = null
  loading = null
}
