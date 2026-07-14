import type { Move } from '../game/gameTypes'

export type MediaPipeGestureLabel = 'Closed_Fist' | 'Open_Palm' | 'Victory' | string

const LABEL_MAP: Record<string, Move> = {
  Closed_Fist: 'rock',
  Open_Palm: 'paper',
  Victory: 'scissors',
}

export function mapMediaPipeLabelToMove(label: string): Move | null {
  return LABEL_MAP[label] ?? null
}

export function getMoveDisplayName(move: Move): string {
  const names: Record<Move, string> = {
    rock: 'ROCK',
    paper: 'PAPER',
    scissors: 'SCISSORS',
  }
  return names[move]
}
