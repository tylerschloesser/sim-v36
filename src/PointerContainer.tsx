import type { AppState } from './state'

export interface PointerContainerProps {
  state: AppState
}

export function PointerContainer({
  state,
}: PointerContainerProps) {
  if (!state.pointer) {
    return null
  }
  return (
    <circle
      cx={state.pointer.position.x}
      cy={state.pointer.position.y}
      r={10}
      fill="red"
    />
  )
}
