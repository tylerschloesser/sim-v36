import { times } from 'lodash-es'
import invariant from 'tiny-invariant'
import { addAgent } from './addAgent'
import { AGENT_SPEED, TICK_RATE } from './const'
import { getCenter } from './entity'
import { inventoryAdd, inventorySub } from './inventory'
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

      switch (job.type) {
        case 'deliver-item': {
          const home = Object.values(draft.entities).at(0)
          invariant(home?.type === 'home')
          inventorySub(home.inventory, job.item)
          inventoryAdd(home.pending, job.item)
          break
        }
      }

      // only assign one job per tick
      availableJobs.splice(0, availableJobs.length)
    }

    if (agent.jobId) {
      const job = draft.jobs[agent.jobId]

      switch (job.type) {
        case 'gather-item': {
          const entity = draft.entities[job.entityId]

          if (agent.item === null) {
            const { arrived } = travelTo(agent, entity)
            if (arrived) {
              switch (job.item) {
                case 'wood': {
                  invariant(entity.type === 'tree')
                  break
                }
                case 'stone': {
                  invariant(entity.type === 'stone')
                  break
                }
                default: {
                  invariant(false)
                }
              }
              agent.item = job.item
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
          break
        }
        case 'deliver-item': {
          const entity = draft.entities[job.entityId]

          if (agent.item === null) {
            const home = Object.values(draft.entities).at(0)
            invariant(home?.type === 'home')
            const { arrived } = travelTo(agent, home)
            if (arrived) {
              inventorySub(home.pending, job.item)
              agent.item = job.item
            }
          } else {
            const { arrived } = travelTo(agent, entity)
            if (arrived) {
              agent.item = null
              invariant(entity.state.type === 'build')
              entity.state.jobIds.delete(job.id)
              if (entity.state.jobIds.size === 0) {
                entity.state = { type: 'idle' }
                switch (entity.type) {
                  case 'home': {
                    times(3, () => {
                      addAgent(draft, getCenter(entity))
                    })
                    break
                  }
                }
              }
              agent.jobId = null
              delete draft.jobs[job.id]
            }
          }

          break
        }
      }
    }
  }
}

function isJobReady(draft: AppState, job: Job): boolean {
  switch (job.type) {
    case 'gather-item': {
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
  if (agent.position.isEqual(center)) {
    return { arrived: true }
  }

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
