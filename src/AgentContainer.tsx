import React from 'react'
import { type Agent } from './state'

export interface AgentContainerProps {
  agent: Agent
}

export const AgentContainer = React.memo(
  function AgentContainer({ agent }: AgentContainerProps) {
    return (
      <circle
        cx={agent.position.x}
        cy={agent.position.y}
        r={10}
        fill="blue"
        opacity={0.8}
      />
    )
  },
)
