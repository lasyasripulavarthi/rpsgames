import { useCallback, useEffect, useRef, useState } from 'react'
import type { Move } from '../game/gameTypes'
import type { GamePhase } from '../game/gameTypes'
import { gestureConfig } from './gestureConfig'
import {
  getGestureRecognizer,
  parseGestureResult,
} from './GestureRecognizerService'
import { extractMove, filterByConfidence } from './gestureTypes'
import { StabilityBuffer } from './stabilityBuffer'
import { estimateHandSize, MotionAnalyzer } from './motionAnalyzer'
import type { GesturePrompt } from '../game/gameTypes'

export interface GestureDetectionState {
  handDetected: boolean
  prompt: GesturePrompt
  stableMove: Move | null
  rawLabel: string | null
  confidence: number
  voteRatio: number
  motionScore: number
  modelReady: boolean
  modelError: boolean
}

export interface UseGestureDetectionOptions {
  videoRef: React.RefObject<HTMLVideoElement | null>
  active: boolean
  captureMode: boolean
  onStableMove?: (move: Move) => void
}

const INACTIVE_PHASES: GamePhase[] = ['idle', 'error', 'matchResult', 'reward']

export function isGesturePhaseActive(phase: GamePhase): boolean {
  return !INACTIVE_PHASES.includes(phase)
}

export function useGestureDetection({
  videoRef,
  active,
  captureMode,
  onStableMove,
}: UseGestureDetectionOptions) {
  const [state, setState] = useState<GestureDetectionState>({
    handDetected: false,
    prompt: null,
    stableMove: null,
    rawLabel: null,
    confidence: 0,
    voteRatio: 0,
    motionScore: 0,
    modelReady: false,
    modelError: false,
  })

  const inferringRef = useRef(false)
  const bufferRef = useRef(
    new StabilityBuffer(
      gestureConfig.bufferSize,
      gestureConfig.minimumVoteRatio,
      gestureConfig.minimumConsecutiveSupport,
    ),
  )
  const motionRef = useRef(new MotionAnalyzer())
  const lastInferTimeRef = useRef(0)
  const rafRef = useRef<number>(0)
  const onStableMoveRef = useRef(onStableMove)
  onStableMoveRef.current = onStableMove
  const lockedRef = useRef(false)

  useEffect(() => {
    if (!captureMode) {
      lockedRef.current = false
      bufferRef.current.reset()
    }
  }, [captureMode])

  useEffect(() => {
    let cancelled = false

    getGestureRecognizer()
      .then(() => {
        if (!cancelled) {
          setState((s) => ({ ...s, modelReady: true, modelError: false }))
        }
      })
      .catch(() => {
        if (!cancelled) {
          setState((s) => ({ ...s, modelError: true }))
        }
      })

    return () => {
      cancelled = true
    }
  }, [])

  const inferFrame = useCallback(async () => {
    const video = videoRef.current
    if (!video || video.readyState < 2 || inferringRef.current) return

    const now = performance.now()
    const minInterval = 1000 / gestureConfig.inferenceFps
    if (now - lastInferTimeRef.current < minInterval) return

    inferringRef.current = true
    lastInferTimeRef.current = now

    try {
      const recognizer = await getGestureRecognizer()
      const result = recognizer.recognizeForVideo(video, now)
      const raw = parseGestureResult(result)
      const filtered = filterByConfidence(
        raw,
        gestureConfig.confidenceThreshold,
      )
      const move = extractMove(filtered)
      const motionScore = raw
        ? motionRef.current.analyze(raw.landmarks)
        : 0
      const handSize = raw ? estimateHandSize(raw.landmarks) : 0

      let prompt: GesturePrompt = null
      if (!raw) {
        prompt = 'showHand'
      } else if (handSize < gestureConfig.handSizeMinRatio) {
        prompt = 'moveCloser'
      } else if (motionScore > gestureConfig.motionThreshold) {
        prompt = 'keepSteady'
      } else if (captureMode) {
        prompt = 'holdMove'
      }

      const stability = bufferRef.current.push(move)
      const handDetected = !!raw

      if (
        captureMode &&
        stability.stableMove &&
        !lockedRef.current &&
        motionScore <= gestureConfig.motionThreshold
      ) {
        lockedRef.current = true
        onStableMoveRef.current?.(stability.stableMove)
      }

      setState({
        handDetected,
        prompt,
        stableMove: stability.stableMove,
        rawLabel: raw?.label ?? null,
        confidence: raw?.confidence ?? 0,
        voteRatio: stability.voteRatio,
        motionScore,
        modelReady: true,
        modelError: false,
      })
    } catch {
      setState((s) => ({ ...s, modelError: true }))
    } finally {
      inferringRef.current = false
    }
  }, [videoRef, captureMode])

  useEffect(() => {
    if (!active) {
      cancelAnimationFrame(rafRef.current)
      return
    }

    const loop = () => {
      void inferFrame()
      rafRef.current = requestAnimationFrame(loop)
    }

    rafRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafRef.current)
  }, [active, inferFrame])

  useEffect(() => {
    if (!active) {
      bufferRef.current.reset()
      motionRef.current.reset()
    }
  }, [active])

  return state
}
