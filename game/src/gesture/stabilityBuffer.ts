import type { Move } from '../game/gameTypes'

export interface GestureSample {
  move: Move | null
  confidence: number
  timestamp: number
}

export interface StabilityResult {
  stableMove: Move | null
  voteRatio: number
  buffer: (Move | null)[]
}

export class StabilityBuffer {
  private buffer: (Move | null)[] = []

  constructor(
    size: number,
    minVoteRatio: number,
    minConsecutive: number,
  ) {
    this.size = size
    this.minVoteRatio = minVoteRatio
    this.minConsecutive = minConsecutive
  }

  private readonly size: number
  private readonly minVoteRatio: number
  private readonly minConsecutive: number

  push(move: Move | null): StabilityResult {
    this.buffer.push(move)
    if (this.buffer.length > this.size) {
      this.buffer.shift()
    }

    if (this.buffer.length === 0) {
      return { stableMove: null, voteRatio: 0, buffer: [...this.buffer] }
    }

    const counts = new Map<Move, number>()
    let validCount = 0
    for (const entry of this.buffer) {
      if (entry) {
        validCount += 1
        counts.set(entry, (counts.get(entry) ?? 0) + 1)
      }
    }

    if (validCount === 0) {
      return { stableMove: null, voteRatio: 0, buffer: [...this.buffer] }
    }

    let bestMove: Move | null = null
    let bestCount = 0
    for (const [move, count] of counts) {
      if (count > bestCount) {
        bestCount = count
        bestMove = move
      }
    }

    const voteRatio = bestCount / this.buffer.length
    const consecutive = this.countTrailing(bestMove)

    const stableMove =
      bestMove &&
      voteRatio >= this.minVoteRatio &&
      consecutive >= this.minConsecutive
        ? bestMove
        : null

    return { stableMove, voteRatio, buffer: [...this.buffer] }
  }

  reset(): void {
    this.buffer = []
  }

  private countTrailing(move: Move | null): number {
    if (!move) return 0
    let count = 0
    for (let i = this.buffer.length - 1; i >= 0; i -= 1) {
      if (this.buffer[i] === move) count += 1
      else break
    }
    return count
  }
}
