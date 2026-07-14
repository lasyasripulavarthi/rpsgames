import type { RefObject } from 'react'
import type { GameState } from '../game/gameTypes'
import { resolveBuddyState } from '../avatar/avatarTypes'
import { CameraView } from '../components/CameraView'
import { BuddyAvatar } from '../components/BuddyAvatar'
import { ScoreHUD } from '../components/ScoreHUD'
import { CountdownOverlay } from '../components/CountdownOverlay'
import { DetectionPrompt, getStatusLabel } from '../components/DetectionPrompt'
import { MoveReveal } from '../components/MoveReveal'
import { RoundResultBanner } from '../components/RoundResultBanner'

interface GameScreenProps {
  state: GameState
  videoRef: RefObject<HTMLVideoElement | null>
  cameraReady: boolean
  voiceListening: boolean
  onBack: () => void
}

export function GameScreen({
  state,
  videoRef,
  cameraReady,
  voiceListening,
  onBack,
}: GameScreenProps) {
  const { phase, scores, roundNumber, currentRound, countdownStep, gesturePrompt, handDetected } =
    state

  const showHud = !['cameraSetup', 'cameraReady'].includes(phase)
  const showCountdown = phase === 'countdown'
  const showGo = showCountdown && countdownStep > 3
  const countdownDisplay = showCountdown && countdownStep <= 3 ? countdownStep : 0
  const showReveal =
    (phase === 'reveal' || phase === 'roundResult') &&
    currentRound.playerMove &&
    currentRound.buddyMove
  const showResult = phase === 'roundResult' && currentRound.result

  const buddyState = resolveBuddyState({
    phase,
    buddyMove: currentRound.buddyMove,
    roundResult: currentRound.result,
    matchWinner: state.matchWinner,
    voiceListening,
  })

  const statusLabel = getStatusLabel(cameraReady, handDetected, gesturePrompt)

  return (
    <div className="relative h-full min-h-[100dvh] overflow-hidden bg-black">
      <CameraView ref={videoRef} />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/50" />

      <div className="absolute right-4 top-[30%] z-10 sm:right-8 md:top-[25%]">
        <BuddyAvatar state={buddyState} />
      </div>

      {showHud && (
        <div className="absolute inset-x-0 top-0 z-10 pt-[env(safe-area-inset-top)]">
          <ScoreHUD
            playerScore={scores.player}
            buddyScore={scores.buddy}
            roundNumber={roundNumber}
          />
        </div>
      )}

      {phase === 'matchIntro' && (
        <div className="absolute inset-x-0 top-[40%] z-10 px-6 text-center">
          <p className="text-xl font-bold text-white drop-shadow-lg">
            First to 2 wins — let&apos;s go!
          </p>
        </div>
      )}

      {showCountdown && (
        <CountdownOverlay step={countdownDisplay} showGo={showGo} />
      )}

      {showReveal && (
        <MoveReveal
          playerMove={currentRound.playerMove!}
          buddyMove={currentRound.buddyMove!}
          visible
        />
      )}

      {showResult && (
        <RoundResultBanner result={currentRound.result!} visible />
      )}

      {(phase === 'cameraReady' || phase === 'roundReady' || phase === 'capture') && (
        <div className="absolute inset-x-0 top-[18%] z-10 flex justify-center px-4">
          <DetectionPrompt prompt={gesturePrompt ?? (phase === 'cameraReady' && !handDetected ? 'showHand' : null)} />
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 z-10 pb-[env(safe-area-inset-bottom)]">
        <div className="mx-4 mb-4 flex items-center justify-between rounded-2xl bg-dark-overlay px-4 py-3">
          <button
            type="button"
            onClick={onBack}
            className="rounded-full bg-white/20 px-4 py-2 text-sm font-bold text-white"
          >
            ← Back
          </button>
          <span className="text-sm font-bold text-white">{statusLabel}</span>
        </div>
      </div>

      {phase === 'cameraSetup' && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/60">
          <p className="text-lg font-bold text-white">Starting camera…</p>
        </div>
      )}
    </div>
  )
}
