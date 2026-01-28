import { generateChunk } from './generateChunk'
import { Vec2 } from './vec2'

export interface Entity {
  id: EntityId
  position: Vec2
  size: Vec2
}

export type EntityId = `entity-${number}`

export interface Tile {
  color: string
  entityId: EntityId | null
}

export type ChunkId = `chunk-${number},${number}`

export interface Chunk {
  id: ChunkId
  position: Vec2
  tiles: Tile[]
}

export interface Pointer {
  position: Vec2
  down: boolean
}

export interface AppState {
  viewport: Vec2
  pointer: Pointer | null
  camera: Vec2
  nextEntityId: number
  entities: Record<EntityId, Entity>
  chunks: Record<ChunkId, Chunk>
}

export function initState(): AppState {
  const draft: AppState = {
    viewport: Vec2.ZERO,
    pointer: null,
    camera: Vec2.ZERO,
    nextEntityId: 0,
    entities: {},
    chunks: {},
  }

  for (let x = -1; x < 1; x++) {
    for (let y = -1; y < 1; y++) {
      const position = new Vec2(x, y)
      generateChunk(draft, position)
    }
  }

  return draft
}
