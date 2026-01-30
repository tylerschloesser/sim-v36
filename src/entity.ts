import { isInteger } from 'lodash-es'
import invariant from 'tiny-invariant'
import { CHUNK_SIZE } from './const'
import type {
  AppState,
  ChunkId,
  Entity,
  EntityType,
  Inventory,
} from './state'
import { Vec2 } from './vec2'

export function getCenter(entity: Entity): Vec2 {
  return entity.position.add(entity.size.mul(0.5))
}

export function getSize(entityType: EntityType): Vec2 {
  switch (entityType) {
    case 'tree':
      return new Vec2(1, 1)
    case 'stone':
      return new Vec2(1, 1)
    case 'home':
      return new Vec2(2, 2)
  }
}

export function getRecipe(
  entityType: EntityType,
): Inventory {
  switch (entityType) {
    case 'home': {
      return {
        wood: 10,
      }
    }
    default: {
      invariant(false)
    }
  }
}

export function isBuildValid(
  state: AppState,
  position: Vec2,
  size: Vec2,
): boolean {
  invariant(isInteger(position.x))
  invariant(isInteger(position.y))
  invariant(isInteger(size.x))
  invariant(isInteger(size.y))
  for (let x = 0; x < size.x; x++) {
    for (let y = 0; y < size.y; y++) {
      const chunkX = Math.floor(
        (position.x + x) / CHUNK_SIZE,
      )
      const chunkY = Math.floor(
        (position.y + y) / CHUNK_SIZE,
      )
      const chunkId: ChunkId = `chunk-${chunkX},${chunkY}`
      const chunk = state.chunks[chunkId]
      if (!chunk) {
        return false
      }

      const tileX = position.x + x - chunkX * CHUNK_SIZE
      const tileY = position.y + y - chunkY * CHUNK_SIZE
      const tileIndex = tileY * CHUNK_SIZE + tileX
      const tile = chunk.tiles[tileIndex]

      if (tile.entityId !== null) {
        return false
      }
    }
  }
  return true
}
