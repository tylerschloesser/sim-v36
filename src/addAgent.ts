import type { AgentId, AppState } from './state'
import { Vec2 } from './vec2'

export function addAgent(draft: AppState): void {
  const id: AgentId = `agent-${draft.nextAgentId++}`
  draft.agents[id] = {
    id,
    position: Vec2.ZERO,
    jobId: null,
    item: null,
  }
}
