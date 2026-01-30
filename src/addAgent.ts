import type { AgentId, AppState } from './state'
import { Vec2 } from './vec2'

export function addAgent(
  draft: AppState,
  position: Vec2,
): void {
  const id: AgentId = `agent-${draft.nextAgentId++}`
  draft.agents[id] = {
    id,
    position,
    jobId: null,
    item: null,
  }
}
