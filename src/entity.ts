import type { Entity } from './state'
import type { Vec2 } from './vec2'

export function getCenter(entity: Entity): Vec2 {
  return entity.position.add(entity.size.mul(0.5))
}
