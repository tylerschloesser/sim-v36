import invariant from 'tiny-invariant'
import { AGENT_SPEED, TICK_RATE } from './const'
import { getCenter } from './entity'
import { inventoryAdd } from './inventory'
import type { Agent, AppState, Entity, Job } from './state'

export function tick(draft: AppState): void {
  draft.tick += 1

  const availableJobs = Object.values(draft.jobs)
    .filter((job) => job.agentId === null)
    .filter((job) => isJobReady(draft, job))

  for (const agent of Object.values(draft.agents)) {
    if (agent.jobId === null && availableJobs.length) {
      const job = availableJobs.shift()
      invariant(job)

      agent.jobId = job.id
      job.agentId = agent.id

      // only assign one job per tick
      availableJobs.splice(0, availableJobs.length)
    }

    if (agent.jobId) {
      const job = draft.jobs[agent.jobId]
      const entity = draft.entities[job.entityId]

      if (agent.item === null) {
        const { arrived } = travelTo(agent, entity)
        if (arrived) {
          agent.item = 'wood'
        }
      } else {
        const home = Object.values(draft.entities).at(0)
        invariant(home?.type === 'home')
        const { arrived } = travelTo(agent, home)
        if (arrived) {
          inventoryAdd(home.inventory, agent.item)
          agent.item = null

          agent.jobId = null
          delete draft.jobs[job.id]
        }
      }
    }
  }
}

function isJobReady(draft: AppState, job: Job): boolean {
  switch (job.type) {
    case 'gather-wood': {
      return true
    }
    case 'deliver-item': {
      const home = Object.values(draft.entities).at(0)
      invariant(home?.type === 'home')
      return (home.inventory[job.item] ?? 0) > 0
    }
  }
}

function travelTo(
  agent: Agent,
  entity: Entity,
): { arrived: boolean } {
  const center = getCenter(entity)
  invariant(!agent.position.isEqual(center))

  const delta = center.sub(agent.position)
  const direction = delta.normalize()
  const velocity = direction.mul(
    AGENT_SPEED * (1 / TICK_RATE),
  )

  const arrived = velocity.length() >= delta.length()
  if (arrived) {
    agent.position = center
  } else {
    agent.position = agent.position.add(velocity)
  }
  return { arrived }
}
