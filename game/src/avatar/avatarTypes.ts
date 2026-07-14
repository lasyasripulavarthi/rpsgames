import type { GamePhase } from '../game/gameTypes'
import type { RoundResult } from '../game/gameTypes'

export type BuddyState =
  | 'idle'
  | 'listening'
  | 'ready'
  | 'countdown'
  | 'rock'
  | 'paper'
  | 'scissors'
  | 'roundWin'
  | 'roundLoss'
  | 'draw'
  | 'matchWin'
  | 'matchLoss'

export interface AvatarContext {
  phase: GamePhase
  buddyMove: 'rock' | 'paper' | 'scissors' | null
  roundResult: RoundResult | null
  matchWinner: 'player' | 'buddy' | null
  voiceListening: boolean
}

export function resolveBuddyState(ctx: AvatarContext): BuddyState {
  if (ctx.phase === 'idle' || ctx.phase === 'waitingForStart') {
    return ctx.voiceListening ? 'listening' : 'idle'
  }

  if (ctx.phase === 'matchResult' || ctx.phase === 'reward') {
    if (ctx.matchWinner === 'player') return 'matchWin'
    if (ctx.matchWinner === 'buddy') return 'matchLoss'
  }

  if (ctx.phase === 'roundResult' || ctx.phase === 'reveal') {
    if (ctx.roundResult === 'draw') return 'draw'
    if (ctx.roundResult === 'playerWin') return 'roundLoss'
    if (ctx.roundResult === 'buddyWin') return 'roundWin'
    if (ctx.buddyMove) return ctx.buddyMove
  }

  if (ctx.phase === 'countdown' || ctx.phase === 'capture') return 'countdown'
  if (ctx.phase === 'roundReady' || ctx.phase === 'matchIntro') return 'ready'

  return 'idle'
}

export const buddyStateEmoji: Record<BuddyState, string> = {
  idle: '🍊',
  listening: '👂',
  ready: '💪',
  countdown: '⏱️',
  rock: '✊',
  paper: '✋',
  scissors: '✌️',
  roundWin: '🎉',
  roundLoss: '😅',
  draw: '🤝',
  matchWin: '🏆',
  matchLoss: '🎊',
}

export const buddyStateLabel: Record<BuddyState, string> = {
  idle: 'Buddy',
  listening: 'Listening…',
  ready: 'Ready!',
  countdown: 'Get ready!',
  rock: 'Rock!',
  paper: 'Paper!',
  scissors: 'Scissors!',
  roundWin: 'Nice one!',
  roundLoss: 'You got me!',
  draw: 'Draw!',
  matchWin: 'Great game!',
  matchLoss: 'I win!',
}
