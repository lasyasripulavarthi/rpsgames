import type { Move } from '../game/gameTypes'
import { mapMediaPipeLabelToMove } from './gestureMapping'

export interface RawGestureResult {
  label: string
  confidence: number
  landmarks: { x: number; y: number; z: number }[]
}

export function filterByConfidence(
  result: RawGestureResult | null,
  threshold: number,
): RawGestureResult | null {
  if (!result || result.confidence < threshold) return null
  return result
}

export function extractMove(result: RawGestureResult | null): Move | null {
  if (!result) return null
  return mapMediaPipeLabelToMove(result.label)
}
