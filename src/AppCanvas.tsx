import type { AppState } from './state'

export interface AppCanvasProps {
  state: AppState
}

export function AppCanvas({ state }: AppCanvasProps) {
  return (
    <svg className="w-full h-full">
      {state.pointer && (
        <circle
          cx={state.pointer.x}
          cy={state.pointer.y}
          r={10}
          fill="red"
        />
      )}
    </svg>
  )
}
