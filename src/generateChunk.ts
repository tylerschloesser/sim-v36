import invariant from 'tiny-invariant'
import { CHUNK_SIZE } from './const'
import type { AppState, ChunkId, Tile } from './state'
import { Vec2 } from './vec2'

export function generateChunk(
  draft: AppState,
  position: Vec2,
) {
  const id: ChunkId = `chunk-${position.x},${position.y}`
  invariant(!draft.chunks[id])

  const tiles = new Array(CHUNK_SIZE ** 2).fill(null).map(
    () =>
      ({
        color: `hsl(${Math.floor(Math.random() * 360)}, 50%, 75%)`,
        entityId: null,
      }) satisfies Tile,
  )

  draft.chunks[id] = {
    id,
    position,
    tiles,
  }
}
