import type { Move, RoundResult, RoundState } from './gameTypes'

const MOVES: Move[] = ['rock', 'paper', 'scissors']

export function generateBuddyMove(): Move {
  const index = crypto.getRandomValues(new Uint32Array(1))[0]! % MOVES.length
  return MOVES[index]!
}

export function determineRoundWinner(
  playerMove: Move,
  buddyMove: Move,
): RoundResult {
  if (playerMove === buddyMove) return 'draw'
  if (
    (playerMove === 'rock' && buddyMove === 'scissors') ||
    (playerMove === 'scissors' && buddyMove === 'paper') ||
    (playerMove === 'paper' && buddyMove === 'rock')
  ) {
    return 'playerWin'
  }
  return 'buddyWin'
}

export function createRoundState(buddyMove: Move): RoundState {
  return {
    buddyMove,
    playerMove: null,
    result: null,
  }
}

export function isValidMove(value: string): value is Move {
  return value === 'rock' || value === 'paper' || value === 'scissors'
}

export function getMoveLabel(move: Move): string {
  return move.toUpperCase()
}
