import type { GestureDetectionState } from '../gesture/useGestureDetection'
import { gestureConfig } from '../gesture/gestureConfig'

interface GestureLabProps {
  gesture: GestureDetectionState
}

export function GestureLab({ gesture }: GestureLabProps) {
  return (
    <div className="min-h-full bg-gray-900 p-4 font-mono text-sm text-green-400">
      <h1 className="mb-4 text-xl font-bold text-white">Gesture Lab (Dev)</h1>
      <dl className="grid gap-2 sm:grid-cols-2">
        <div>
          <dt className="text-gray-500">Model ready</dt>
          <dd>{String(gesture.modelReady)}</dd>
        </div>
        <div>
          <dt className="text-gray-500">Model error</dt>
          <dd>{String(gesture.modelError)}</dd>
        </div>
        <div>
          <dt className="text-gray-500">Hand detected</dt>
          <dd>{String(gesture.handDetected)}</dd>
        </div>
        <div>
          <dt className="text-gray-500">Raw label</dt>
          <dd>{gesture.rawLabel ?? '—'}</dd>
        </div>
        <div>
          <dt className="text-gray-500">Confidence</dt>
          <dd>{gesture.confidence.toFixed(3)}</dd>
        </div>
        <div>
          <dt className="text-gray-500">Vote ratio</dt>
          <dd>{gesture.voteRatio.toFixed(3)}</dd>
        </div>
        <div>
          <dt className="text-gray-500">Motion score</dt>
          <dd>{gesture.motionScore.toFixed(4)}</dd>
        </div>
        <div>
          <dt className="text-gray-500">Stable move</dt>
          <dd>{gesture.stableMove ?? '—'}</dd>
        </div>
        <div>
          <dt className="text-gray-500">Prompt</dt>
          <dd>{gesture.prompt ?? '—'}</dd>
        </div>
      </dl>
      <section className="mt-6 text-gray-400">
        <h2 className="text-white">Config</h2>
        <pre className="mt-2 overflow-x-auto text-xs">
          {JSON.stringify(gestureConfig, null, 2)}
        </pre>
      </section>
    </div>
  )
}
