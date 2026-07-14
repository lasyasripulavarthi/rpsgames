export const gameConfig = {
  winsToMatch: 2,
  countdownSteps: [1, 2, 3] as const,
  countdownIntervalMs: 900,
  goHoldMs: 400,
  captureWindowMs: 2500,
  revealDurationMs: 400,
  drawResultHoldMs: 1100,
  roundResultHoldMs: 1800,
  matchIntroMs: 2500,
  screenTransitionMs: 300,
} as const
