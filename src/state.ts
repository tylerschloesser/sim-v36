import { times } from 'lodash-es'
import { addAgent } from './addAgent'
import { addEntity } from './addEntity'
import { generateChunk } from './generateChunk'
import { Vec2 } from './vec2'

export interface BuildEntityState {
  type: 'build'
  jobIds: Set<JobId>
}

export interface IdleEntityState {
  type: 'idle'
}

export type EntityState = BuildEntityState | IdleEntityState

interface EntityBase {
  id: EntityId
  state: EntityState
  position: Vec2
  size: Vec2
}

export type Item = 'wood' | 'stone'

export type Inventory = Partial<Record<Item, number>>

export interface TreeEntity extends EntityBase {
  type: 'tree'
}

export interface StoneEntity extends EntityBase {
  type: 'stone'
}

export interface HomeEntity extends EntityBase {
  type: 'home'
  inventory: Inventory
  pending: Inventory
}

export type Entity = TreeEntity | HomeEntity | StoneEntity

export type EntityType = Entity['type']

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

export type AgentId = `agent-${number}`

export interface Agent {
  id: AgentId
  position: Vec2
  jobId: JobId | null
  item: Item | null
}

export type JobId = `job-${number}`

export interface GatherItemJob {
  id: JobId
  type: 'gather-item'
  agentId: AgentId | null
  entityId: EntityId
  item: Item
}

export interface DeliverItemJob {
  id: JobId
  type: 'deliver-item'
  agentId: AgentId | null
  entityId: EntityId
  item: Item
}

export type Job = GatherItemJob | DeliverItemJob

export type JobType = Job['type']

export interface Build {
  type: EntityType
}

export interface AppState {
  tick: number
  viewport: Vec2
  pointer: Pointer | null
  camera: Vec2
  nextEntityId: number
  entities: Record<EntityId, Entity>
  chunks: Record<ChunkId, Chunk>
  nextAgentId: number
  agents: Record<AgentId, Agent>
  nextJobId: number
  jobs: Record<JobId, Job>
  build: Build | null
}

export function initState(): AppState {
  const draft: AppState = {
    tick: 0,
    viewport: Vec2.ZERO,
    pointer: null,
    camera: Vec2.ZERO,
    nextEntityId: 0,
    entities: {},
    chunks: {},
    nextAgentId: 0,
    agents: {},
    nextJobId: 0,
    jobs: {},
    build: null,
  }

  for (let x = -1; x < 1; x++) {
    for (let y = -1; y < 1; y++) {
      const position = new Vec2(x, y)
      generateChunk(draft, position)
    }
  }

  times(3, () => {
    addAgent(draft, Vec2.ZERO)
  })

  addEntity(draft, (id) => ({
    id,
    type: 'home',
    state: { type: 'idle' },
    position: new Vec2(-1, -1),
    size: new Vec2(2, 2),
    inventory: {},
    pending: {},
  }))

  addEntity(draft, (id) => ({
    id,
    type: 'tree',
    state: { type: 'idle' },
    position: new Vec2(2, 2),
    size: new Vec2(1, 1),
  }))

  addEntity(draft, (id) => ({
    id,
    type: 'stone',
    state: { type: 'idle' },
    position: new Vec2(-4, -3),
    size: new Vec2(1, 1),
  }))

  return draft
}
