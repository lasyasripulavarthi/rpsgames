import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { GameProvider, useGame } from './GameProvider'
import { CameraError } from '../components/CameraError'
import { HelpPanel } from '../components/HelpPanel'
import { WelcomeScreen } from '../screens/WelcomeScreen'
import { GameScreen } from '../screens/GameScreen'
import { PlayerWinScreen } from '../screens/PlayerWinScreen'
import { BuddyWinScreen } from '../screens/BuddyWinScreen'
import { GestureLab } from '../screens/GestureLab'
import { useCamera } from '../camera/useCamera'
import { useGestureDetection } from '../gesture/useGestureDetection'

function MainGame() {
  const {
    state,
    videoRef,
    startGame,
    playAgain,
    backToWelcome,
    retryCamera,
    cameraReady,
    voiceListening,
    voiceSupported,
  } = useGame()
  const [helpOpen, setHelpOpen] = useState(false)

  if (state.phase === 'idle') {
    return (
      <>
        <WelcomeScreen
          onStart={startGame}
          onHelp={() => setHelpOpen(true)}
          voiceListening={voiceListening}
          voiceSupported={voiceSupported}
        />
        <HelpPanel open={helpOpen} onClose={() => setHelpOpen(false)} />
      </>
    )
  }

  if (state.phase === 'reward' || (state.phase === 'matchResult' && state.matchWinner === 'player')) {
    return <PlayerWinScreen onPlayAgain={playAgain} />
  }

  if (state.phase === 'matchResult' && state.matchWinner === 'buddy') {
    return <BuddyWinScreen onPlayAgain={playAgain} />
  }

  return (
    <>
      <GameScreen
        state={state}
        videoRef={videoRef}
        cameraReady={cameraReady}
        voiceListening={voiceListening}
        onBack={backToWelcome}
      />
      <CameraError
        errorCode={state.errorCode}
        onRetry={retryCamera}
        onBack={backToWelcome}
      />
      <HelpPanel open={helpOpen} onClose={() => setHelpOpen(false)} />
    </>
  )
}

function LabRoute() {
  const { videoRef, isReady, start } = useCamera()
  const gesture = useGestureDetection({
    videoRef,
    active: isReady,
    captureMode: false,
  })

  return (
    <div className="relative min-h-full">
      {!isReady && (
        <div className="p-4">
          <button
            type="button"
            className="rounded bg-brand-green px-4 py-2 text-white"
            onClick={() => void start()}
          >
            Start Camera for Lab
          </button>
        </div>
      )}
      {isReady && (
        <video
          ref={videoRef}
          className="fixed inset-0 h-full w-full object-cover opacity-30"
          style={{ transform: 'scaleX(-1)' }}
          playsInline
          muted
          autoPlay
        />
      )}
      <div className="relative z-10">
        <GestureLab gesture={gesture} />
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <GameProvider>
              <MainGame />
            </GameProvider>
          }
        />
        {import.meta.env.DEV && <Route path="/lab" element={<LabRoute />} />}
      </Routes>
    </BrowserRouter>
  )
}
