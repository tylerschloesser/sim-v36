import invariant from 'tiny-invariant'
import type { AppState, EntityId, JobId } from './state'

export function addJob(
  draft: AppState,
  entityId: EntityId,
): void {
  invariant(draft.entities[entityId].type === 'tree')

  const id: JobId = `job-${draft.nextJobId++}`
  draft.jobs[id] = {
    id,
    type: 'gather-wood',
    agentId: null,
    entityId,
  }
}
