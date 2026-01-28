import { Vec2 } from './vec2'

interface Pointer {
  position: Vec2
  down: boolean
}

export interface AppState {
  pointer: Pointer | null
  camera: Vec2
}

export function initState(): AppState {
  return {
    pointer: null,
    camera: Vec2.ZERO,
  }
}
