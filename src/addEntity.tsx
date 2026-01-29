import invariant from 'tiny-invariant'
import { CHUNK_SIZE } from './const'
import type {
  AppState,
  ChunkId,
  Entity,
  EntityId,
} from './state'

export function addEntity(
  draft: AppState,
  callback: (id: EntityId) => Entity,
): void {
  const id: EntityId = `entity-${draft.nextEntityId++}`
  invariant(!draft.entities[id])
  const entity = callback(id)
  draft.entities[id] = entity

  for (let x = 0; x < entity.size.x; x++) {
    for (let y = 0; y < entity.size.y; y++) {
      const chunkX = Math.floor(
        (entity.position.x + x) / CHUNK_SIZE,
      )
      const chunkY = Math.floor(
        (entity.position.y + y) / CHUNK_SIZE,
      )

      const chunkId =
        `chunk-${chunkX},${chunkY}` satisfies ChunkId
      const chunk = draft.chunks[chunkId]
      invariant(chunk)

      const tileX =
        entity.position.x + x - chunkX * CHUNK_SIZE
      const tileY =
        entity.position.y + y - chunkY * CHUNK_SIZE

      invariant(tileX >= 0 && tileX < CHUNK_SIZE)
      invariant(tileY >= 0 && tileY < CHUNK_SIZE)
      const tileIndex = tileY * CHUNK_SIZE + tileX
      const tile = chunk.tiles.at(tileIndex)
      invariant(tile)
      invariant(tile.entityId === null)
      tile.entityId = id
    }
  }
}
