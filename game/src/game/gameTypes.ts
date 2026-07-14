export type Move = 'rock' | 'paper' | 'scissors'

export type RoundResult = 'playerWin' | 'buddyWin' | 'draw'

export type GamePhase =
  | 'idle'
  | 'cameraSetup'
  | 'cameraReady'
  | 'waitingForStart'
  | 'matchIntro'
  | 'roundReady'
  | 'countdown'
  | 'capture'
  | 'reveal'
  | 'roundResult'
  | 'matchResult'
  | 'reward'
  | 'error'

export type CameraStatus = 'idle' | 'requesting' | 'active' | 'error'

export type GesturePrompt =
  | null
  | 'showHand'
  | 'moveCloser'
  | 'keepSteady'
  | 'holdMove'
  | 'moveNotDetected'

export type ErrorCode =
  | 'cameraDenied'
  | 'cameraUnavailable'
  | 'modelLoadFailed'
  | 'unknown'

export interface RoundState {
  buddyMove: Move | null
  playerMove: Move | null
  result: RoundResult | null
}

export interface MatchScores {
  player: number
  buddy: number
}

export interface GameState {
  phase: GamePhase
  scores: MatchScores
  roundNumber: number
  currentRound: RoundState
  countdownStep: number
  matchWinner: 'player' | 'buddy' | null
  cameraStatus: CameraStatus
  errorCode: ErrorCode | null
  gesturePrompt: GesturePrompt
  handDetected: boolean
}

export type GameAction =
  | { type: 'START_GAME' }
  | { type: 'CAMERA_REQUESTING' }
  | { type: 'CAMERA_READY' }
  | { type: 'CAMERA_ERROR'; code: ErrorCode }
  | { type: 'RETRY_CAMERA' }
  | { type: 'BACK_TO_WELCOME' }
  | { type: 'HAND_DETECTED'; detected: boolean }
  | { type: 'GESTURE_PROMPT'; prompt: GesturePrompt }
  | { type: 'BEGIN_MATCH' }
  | { type: 'BEGIN_ROUND'; buddyMove: Move }
  | { type: 'COUNTDOWN_TICK'; step: number }
  | { type: 'OPEN_CAPTURE' }
  | { type: 'LOCK_PLAYER_MOVE'; move: Move }
  | { type: 'GESTURE_TIMEOUT' }
  | { type: 'MOVE_NOT_DETECTED' }
  | { type: 'REVEAL' }
  | { type: 'ROUND_COMPLETE'; result: RoundResult; playerMove: Move }
  | { type: 'NEXT_ROUND' }
  | { type: 'MATCH_COMPLETE'; winner: 'player' | 'buddy' }
  | { type: 'SHOW_REWARD' }
  | { type: 'PLAY_AGAIN' }
