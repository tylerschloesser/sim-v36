import React, { useMemo } from 'react'
import { TILE_SIZE } from './const'
import { type Agent } from './state'

export interface AgentContainerProps {
  agent: Agent
}

export const AgentContainer = React.memo(
  function AgentContainer({ agent }: AgentContainerProps) {
    const transform = useMemo(() => {
      const translate = agent.position.mul(TILE_SIZE)
      return `translate(${translate.x}, ${translate.y})`
    }, [agent.position])

    return (
      <circle
        transform={transform}
        r={10}
        fill="blue"
        opacity={0.8}
      />
    )
  },
)
