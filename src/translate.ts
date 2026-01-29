import { TILE_SIZE } from './const'
import type { AppState } from './state'
import type { Vec2 } from './vec2'

export function screenToWorld(
  state: AppState,
  screen: Vec2,
): Vec2 {
  return screen
    .sub(state.viewport.div(2))
    .div(TILE_SIZE)
    .add(state.camera)
}
