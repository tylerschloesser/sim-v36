import React, { useMemo } from 'react'
import { TILE_SIZE } from './const'
import type { Entity } from './state'

export interface EntityContainerProps {
  entity: Entity
}

export const EntityContainer = React.memo(
  function EntityContainer({
    entity,
  }: EntityContainerProps) {
    const props = useMemo(() => {
      return {
        x: entity.position.x * TILE_SIZE,
        y: entity.position.y * TILE_SIZE,
        width: entity.size.x * TILE_SIZE,
        height: entity.size.y * TILE_SIZE,
      }
    }, [entity.position, entity.size])

    return <rect {...props} fill="red" opacity={0.5} />
  },
)
