import invariant from 'tiny-invariant'
import type { AppState, Entity, EntityId } from './state'

export function addEntity(
  draft: AppState,
  callback: (id: EntityId) => Entity,
): void {
  const id: EntityId = `entity-${draft.nextEntityId++}`
  invariant(!draft.entities[id])
  draft.entities[id] = callback(id)
}
