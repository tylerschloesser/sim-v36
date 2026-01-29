import { useMemo } from 'react'
import { AgentContainer } from './AgentContainer'
import { BuildContainer } from './BuildContainer'
import { ChunkContainer } from './ChunkContainer'
import { EntityContainer } from './EntityContainer'
import { GridContainer } from './GridContainer'
import { PointerContainer } from './PointerContainer'
import { TILE_SIZE } from './const'
import type { AppState } from './state'

export interface AppCanvasProps {
  state: AppState
}

export function AppCanvas({ state }: AppCanvasProps) {
  const transform = useMemo(() => {
    const translate = state.camera
      .mul(-TILE_SIZE)
      .add(state.viewport.div(2))
    return `translate(${translate.x}, ${translate.y})`
  }, [state.camera, state.viewport])

  return (
    <svg className="w-full h-full">
      <g transform={transform}>
        {Object.values(state.chunks).map((chunk) => (
          <ChunkContainer key={chunk.id} chunk={chunk} />
        ))}
        {Object.values(state.entities).map((entity) => (
          <EntityContainer
            key={entity.id}
            entity={entity}
          />
        ))}
        <BuildContainer state={state} />
        {Object.values(state.agents).map((agent) => (
          <AgentContainer key={agent.id} agent={agent} />
        ))}
        <PointerContainer state={state} />
      </g>
      <GridContainer state={state} />
    </svg>
  )
}
