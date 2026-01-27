import type { Vec2 } from './vec2'

export interface AppState {
  pointer: Vec2 | null
}

export function initState(): AppState {
  return {
    pointer: null,
  }
}
