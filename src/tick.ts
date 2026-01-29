import invariant from 'tiny-invariant'
import { AGENT_SPEED, TICK_RATE } from './const'
import { getCenter } from './entity'
import type { AppState } from './state'

export function tick(draft: AppState): void {
  draft.tick += 1

  const availableJobs = Object.values(draft.jobs).filter(
    (job) => job.agentId === null,
  )

  for (const agent of Object.values(draft.agents)) {
    if (agent.jobId === null && availableJobs.length) {
      const job = availableJobs.shift()
      invariant(job)

      agent.jobId = job.id
      job.agentId = agent.id
    }

    if (agent.jobId) {
      const job = draft.jobs[agent.jobId]
      const entity = draft.entities[job.entityId]

      if (agent.item === null) {
        const center = getCenter(entity)
        invariant(!agent.position.isEqual(center))

        const delta = center.sub(agent.position)
        const direction = delta.normalize()
        const velocity = direction.mul(
          AGENT_SPEED * (1 / TICK_RATE),
        )

        if (velocity.length() >= delta.length()) {
          agent.position = center
          agent.item = 'wood'
        } else {
          agent.position = agent.position.add(velocity)
        }
      }
    }
  }
}
