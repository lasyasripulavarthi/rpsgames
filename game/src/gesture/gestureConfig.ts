export const gestureConfig = {
  inferenceFps: 12,
  confidenceThreshold: 0.6,
  bufferSize: 8,
  minimumVoteRatio: 0.6,
  minimumConsecutiveSupport: 3,
  holdDurationMs: 300,
  motionThreshold: 0.08,
  enableGeometryValidation: false,
  handSizeMinRatio: 0.04,
  mediapipeWasmPath:
    'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/wasm',
  modelAssetPath:
    'https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task',
} as const

export type GestureConfig = typeof gestureConfig
