import { gameConfig } from './gameConfig'
import type { GameAction, GameState } from './gameTypes'

export const initialGameState: GameState = {
  phase: 'idle',
  scores: { player: 0, buddy: 0 },
  roundNumber: 0,
  currentRound: { buddyMove: null, playerMove: null, result: null },
  countdownStep: 0,
  matchWinner: null,
  cameraStatus: 'idle',
  errorCode: null,
  gesturePrompt: null,
  handDetected: false,
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START_GAME':
      return {
        ...state,
        phase: 'cameraSetup',
        cameraStatus: 'requesting',
        errorCode: null,
        gesturePrompt: null,
      }

    case 'CAMERA_REQUESTING':
      return { ...state, cameraStatus: 'requesting' }

    case 'CAMERA_READY':
      return {
        ...state,
        phase: 'cameraReady',
        cameraStatus: 'active',
        errorCode: null,
      }

    case 'CAMERA_ERROR':
      return {
        ...state,
        phase: 'error',
        cameraStatus: 'error',
        errorCode: action.code,
      }

    case 'RETRY_CAMERA':
      return {
        ...state,
        phase: 'cameraSetup',
        cameraStatus: 'requesting',
        errorCode: null,
      }

    case 'BACK_TO_WELCOME':
      return {
        ...initialGameState,
        phase: 'idle',
      }

    case 'HAND_DETECTED':
      return { ...state, handDetected: action.detected }

    case 'GESTURE_PROMPT':
      return { ...state, gesturePrompt: action.prompt }

    case 'BEGIN_MATCH':
      return {
        ...state,
        phase: 'matchIntro',
        scores: { player: 0, buddy: 0 },
        roundNumber: 0,
        matchWinner: null,
        currentRound: { buddyMove: null, playerMove: null, result: null },
      }

    case 'BEGIN_ROUND':
      return {
        ...state,
        phase: 'countdown',
        roundNumber: state.roundNumber + 1,
        countdownStep: 0,
        gesturePrompt: null,
        currentRound: {
          buddyMove: action.buddyMove,
          playerMove: null,
          result: null,
        },
      }

    case 'COUNTDOWN_TICK':
      return { ...state, countdownStep: action.step }

    case 'OPEN_CAPTURE':
      return { ...state, phase: 'capture', gesturePrompt: 'holdMove' }

    case 'LOCK_PLAYER_MOVE':
      return {
        ...state,
        currentRound: {
          ...state.currentRound,
          playerMove: action.move,
        },
      }

    case 'GESTURE_TIMEOUT':
    case 'MOVE_NOT_DETECTED':
      return {
        ...state,
        phase: 'roundReady',
        gesturePrompt: 'moveNotDetected',
        currentRound: {
          buddyMove: state.currentRound.buddyMove,
          playerMove: null,
          result: null,
        },
      }

    case 'REVEAL':
      return { ...state, phase: 'reveal', gesturePrompt: null }

    case 'ROUND_COMPLETE': {
      const newScores = { ...state.scores }
      if (action.result === 'playerWin') newScores.player += 1
      if (action.result === 'buddyWin') newScores.buddy += 1

      const playerWins = newScores.player >= gameConfig.winsToMatch
      const buddyWins = newScores.buddy >= gameConfig.winsToMatch

      return {
        ...state,
        phase: playerWins || buddyWins ? 'matchResult' : 'roundResult',
        scores: newScores,
        matchWinner: playerWins ? 'player' : buddyWins ? 'buddy' : null,
        currentRound: {
          ...state.currentRound,
          playerMove: action.playerMove,
          result: action.result,
        },
      }
    }

    case 'NEXT_ROUND':
      return {
        ...state,
        phase: 'roundReady',
        gesturePrompt: null,
        currentRound: { buddyMove: null, playerMove: null, result: null },
      }

    case 'MATCH_COMPLETE':
      return {
        ...state,
        phase: 'matchResult',
        matchWinner: action.winner,
      }

    case 'SHOW_REWARD':
      return { ...state, phase: 'reward' }

    case 'PLAY_AGAIN':
      return {
        ...state,
        phase: 'matchIntro',
        scores: { player: 0, buddy: 0 },
        roundNumber: 0,
        matchWinner: null,
        countdownStep: 0,
        gesturePrompt: null,
        currentRound: { buddyMove: null, playerMove: null, result: null },
      }

    default:
      return state
  }
}
