import type { AppState } from './state'

export interface BuildContainerProps {
  state: AppState
}

export function BuildContainer({
  state,
}: BuildContainerProps) {
  void state
  return null
}
