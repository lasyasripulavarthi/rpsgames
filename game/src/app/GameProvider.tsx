import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
  useRef,
  type ReactNode,
  type RefObject,
} from 'react'
import { audioManager } from '../audio/AudioManager'
import { useCamera } from '../camera/useCamera'
import { gameConfig } from '../game/gameConfig'
import { generateBuddyMove, determineRoundWinner } from '../game/gameEngine'
import { gameReducer, initialGameState } from '../game/gameReducer'
import type { GameState, Move } from '../game/gameTypes'
import {
  isGesturePhaseActive,
  useGestureDetection,
} from '../gesture/useGestureDetection'
import { useVoiceStart } from '../voice/useVoiceStart'
import type { GestureDetectionState } from '../gesture/useGestureDetection'

interface GameContextValue {
  state: GameState
  videoRef: RefObject<HTMLVideoElement | null>
  startGame: () => void
  playAgain: () => void
  backToWelcome: () => void
  retryCamera: () => void
  gesture: GestureDetectionState
  cameraReady: boolean
  voiceListening: boolean
  voiceSupported: boolean
}

const GameContext = createContext<GameContextValue | null>(null)

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error('useGame must be used within GameProvider')
  return ctx
}

function mapCameraError(code: string): 'cameraDenied' | 'cameraUnavailable' | 'unknown' {
  if (code === 'denied') return 'cameraDenied'
  if (code === 'unavailable') return 'cameraUnavailable'
  return 'unknown'
}

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialGameState)
  const { videoRef, error: cameraError, isReady: cameraReady, start: startCamera, stop: stopCamera } =
    useCamera()

  const timersRef = useRef<number[]>([])
  const buddyMoveRef = useRef<Move | null>(null)
  const matchStartedRef = useRef(false)

  const clearTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []
  }, [])

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms)
    timersRef.current.push(id)
  }, [])

  const beginRound = useCallback(() => {
    const buddyMove = generateBuddyMove()
    buddyMoveRef.current = buddyMove
    dispatch({ type: 'BEGIN_ROUND', buddyMove })

    let step = 0
    const tickCountdown = () => {
      step += 1
      dispatch({ type: 'COUNTDOWN_TICK', step })

      if (step <= 3) {
        audioManager.play(`countdown_${step}` as 'countdown_1')
        schedule(tickCountdown, gameConfig.countdownIntervalMs)
      } else if (step === 4) {
        audioManager.play('go')
        schedule(() => {
          dispatch({ type: 'OPEN_CAPTURE' })
          schedule(() => {
            dispatch({ type: 'GESTURE_TIMEOUT' })
            schedule(() => {
              audioManager.play('move_not_detected')
              beginRound()
            }, 1500)
          }, gameConfig.captureWindowMs)
        }, gameConfig.goHoldMs)
      }
    }

    schedule(tickCountdown, gameConfig.countdownIntervalMs)
  }, [schedule])

  const completeRound = useCallback(
    (playerMove: Move) => {
      const buddyMove = buddyMoveRef.current
      if (!buddyMove) return

      dispatch({ type: 'REVEAL' })

      schedule(() => {
        const result = determineRoundWinner(playerMove, buddyMove)
        const nextPlayer =
          state.scores.player + (result === 'playerWin' ? 1 : 0)
        const nextBuddy =
          state.scores.buddy + (result === 'buddyWin' ? 1 : 0)

        dispatch({ type: 'ROUND_COMPLETE', result, playerMove })

        if (result === 'draw') audioManager.play('draw')
        else if (result === 'playerWin') audioManager.play('player_round_win')
        else audioManager.play('buddy_round_win')

        const holdMs =
          result === 'draw'
            ? gameConfig.drawResultHoldMs
            : gameConfig.roundResultHoldMs

        schedule(() => {
          if (nextPlayer >= gameConfig.winsToMatch) {
            audioManager.play('player_match_win')
            dispatch({ type: 'SHOW_REWARD' })
            return
          }
          if (nextBuddy >= gameConfig.winsToMatch) {
            audioManager.play('buddy_match_win')
            return
          }

          dispatch({ type: 'NEXT_ROUND' })
          schedule(beginRound, 400)
        }, holdMs)
      }, gameConfig.revealDurationMs)
    },
    [schedule, beginRound, state.scores],
  )

  const onStableMove = useCallback(
    (move: Move) => {
      if (state.phase !== 'capture') return
      clearTimers()
      dispatch({ type: 'LOCK_PLAYER_MOVE', move })
      completeRound(move)
    },
    [state.phase, clearTimers, completeRound],
  )

  const gestureActive = isGesturePhaseActive(state.phase) && cameraReady
  const captureMode = state.phase === 'capture'

  const gesture = useGestureDetection({
    videoRef,
    active: gestureActive,
    captureMode,
    onStableMove,
  })

  const startGame = useCallback(() => {
    audioManager.unlock()
    clearTimers()
    dispatch({ type: 'START_GAME' })
  }, [clearTimers])

  const { supported: voiceSupported, listening: voiceListening } = useVoiceStart(
    startGame,
    state.phase === 'idle',
  )

  useEffect(() => {
    audioManager.preload()
  }, [])

  useEffect(() => {
    if (state.phase === 'cameraSetup') {
      void startCamera()
    }
  }, [state.phase, startCamera])

  useEffect(() => {
    if (state.phase === 'cameraSetup' && cameraReady) {
      dispatch({ type: 'CAMERA_READY' })
    }
  }, [state.phase, cameraReady])

  useEffect(() => {
    if (cameraError && state.phase === 'cameraSetup') {
      dispatch({ type: 'CAMERA_ERROR', code: mapCameraError(cameraError) })
    }
  }, [cameraError, state.phase])

  useEffect(() => {
    if (gesture.modelError && state.phase !== 'error') {
      dispatch({ type: 'CAMERA_ERROR', code: 'modelLoadFailed' })
    }
  }, [gesture.modelError, state.phase])

  useEffect(() => {
    dispatch({ type: 'HAND_DETECTED', detected: gesture.handDetected })
    if (gesture.prompt && state.phase !== 'capture') {
      dispatch({ type: 'GESTURE_PROMPT', prompt: gesture.prompt })
    }
  }, [gesture.handDetected, gesture.prompt, state.phase])

  useEffect(() => {
    if (state.phase === 'idle' || state.phase === 'cameraSetup') {
      matchStartedRef.current = false
    }
  }, [state.phase])

  useEffect(() => {
    if (
      state.phase === 'cameraReady' &&
      gesture.handDetected &&
      gesture.modelReady &&
      !matchStartedRef.current
    ) {
      matchStartedRef.current = true
      schedule(() => {
        dispatch({ type: 'BEGIN_MATCH' })
        audioManager.play('welcome')
        schedule(beginRound, gameConfig.matchIntroMs)
      }, 800)
    }
  }, [state.phase, gesture.handDetected, gesture.modelReady, schedule, beginRound])

  const playAgain = useCallback(() => {
    clearTimers()
    dispatch({ type: 'PLAY_AGAIN' })
    schedule(beginRound, gameConfig.matchIntroMs)
  }, [clearTimers, schedule, beginRound])

  const backToWelcome = useCallback(() => {
    clearTimers()
    stopCamera()
    dispatch({ type: 'BACK_TO_WELCOME' })
  }, [clearTimers, stopCamera])

  const retryCamera = useCallback(() => {
    clearTimers()
    dispatch({ type: 'RETRY_CAMERA' })
  }, [clearTimers])

  useEffect(() => {
    return () => {
      clearTimers()
      stopCamera()
    }
  }, [clearTimers, stopCamera])

  useEffect(() => {
    if (document.visibilityState === 'hidden') {
      clearTimers()
    }
  }, [clearTimers])

  const value: GameContextValue = {
    state,
    videoRef,
    startGame,
    playAgain,
    backToWelcome,
    retryCamera,
    gesture,
    cameraReady,
    voiceListening,
    voiceSupported,
  }

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}
