import invariant from 'tiny-invariant'
import { CHUNK_SIZE, TILE_SIZE } from './const'
import type {
  AppState,
  Chunk,
  ChunkId,
  Entity,
  Tile,
} from './state'
import type { Vec2 } from './vec2'

interface PointerHit {
  chunk: Chunk
  tile: Tile
  entity: Entity | null
}

export function getPointerHit(
  draft: AppState,
  screen: Vec2,
): PointerHit | null {
  const world = screen
    .sub(draft.viewport.div(2))
    .div(TILE_SIZE)
    .add(draft.camera)
    .map(Math.floor)

  const chunkX = Math.floor(world.x / CHUNK_SIZE)
  const chunkY = Math.floor(world.y / CHUNK_SIZE)
  const chunkId =
    `chunk-${chunkX},${chunkY}` satisfies ChunkId
  const chunk = draft.chunks[chunkId]
  if (!chunk) {
    return null
  }

  const tileX = world.x - chunkX * CHUNK_SIZE
  const tileY = world.y - chunkY * CHUNK_SIZE

  invariant(tileX >= 0 && tileX < CHUNK_SIZE)
  invariant(tileY >= 0 && tileY < CHUNK_SIZE)

  const tileIndex = tileY * CHUNK_SIZE + tileX
  const tile = chunk.tiles.at(tileIndex)
  invariant(tile)

  let entity: Entity | null = null
  if (tile.entityId !== null) {
    entity = draft.entities[tile.entityId]
  }

  return { chunk, tile, entity }
}
