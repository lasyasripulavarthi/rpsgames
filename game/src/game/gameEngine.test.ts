import { describe, expect, it } from 'vitest'
import {
  determineRoundWinner,
  generateBuddyMove,
  isValidMove,
} from './gameEngine'
import { mapMediaPipeLabelToMove } from '../gesture/gestureMapping'
import { StabilityBuffer } from '../gesture/stabilityBuffer'
import { gameConfig } from './gameConfig'

describe('gameEngine', () => {
  it('determines rock beats scissors', () => {
    expect(determineRoundWinner('rock', 'scissors')).toBe('playerWin')
    expect(determineRoundWinner('scissors', 'rock')).toBe('buddyWin')
  })

  it('determines scissors beats paper', () => {
    expect(determineRoundWinner('scissors', 'paper')).toBe('playerWin')
    expect(determineRoundWinner('paper', 'scissors')).toBe('buddyWin')
  })

  it('determines paper beats rock', () => {
    expect(determineRoundWinner('paper', 'rock')).toBe('playerWin')
    expect(determineRoundWinner('rock', 'paper')).toBe('buddyWin')
  })

  it('detects draws', () => {
    expect(determineRoundWinner('rock', 'rock')).toBe('draw')
    expect(determineRoundWinner('paper', 'paper')).toBe('draw')
    expect(determineRoundWinner('scissors', 'scissors')).toBe('draw')
  })

  it('generates valid buddy moves', () => {
    for (let i = 0; i < 20; i += 1) {
      expect(isValidMove(generateBuddyMove())).toBe(true)
    }
  })

  it('uses first to 2 wins config', () => {
    expect(gameConfig.winsToMatch).toBe(2)
  })
})

describe('gestureMapping', () => {
  it('maps MediaPipe labels to moves', () => {
    expect(mapMediaPipeLabelToMove('Closed_Fist')).toBe('rock')
    expect(mapMediaPipeLabelToMove('Open_Palm')).toBe('paper')
    expect(mapMediaPipeLabelToMove('Victory')).toBe('scissors')
    expect(mapMediaPipeLabelToMove('Unknown')).toBeNull()
  })
})

describe('StabilityBuffer', () => {
  it('requires vote ratio and consecutive support', () => {
    const buffer = new StabilityBuffer(5, 0.6, 3)
    expect(buffer.push('rock').stableMove).toBeNull()
    expect(buffer.push('rock').stableMove).toBeNull()
    expect(buffer.push('rock').stableMove).toBe('rock')
  })

  it('rejects unstable mixed buffer', () => {
    const buffer = new StabilityBuffer(5, 0.6, 3)
    buffer.push('rock')
    buffer.push('paper')
    buffer.push('rock')
    buffer.push('paper')
    expect(buffer.push('rock').stableMove).toBeNull()
  })
})
