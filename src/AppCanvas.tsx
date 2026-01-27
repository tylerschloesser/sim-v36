import type { AppState } from './state'

export interface AppCanvasProps {
  state: AppState
}

export function AppCanvas({ state }: AppCanvasProps) {
  void state
  return <svg className="w-full h-full"></svg>
}
