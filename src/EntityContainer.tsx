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

    let fill: string
    switch (entity.type) {
      case 'home': {
        fill = 'red'
        break
      }
      case 'tree': {
        fill = 'green'
        break
      }
      case 'stone': {
        fill = 'purple'
        break
      }
    }

    return <rect {...props} fill={fill} opacity={0.5} />
  },
)
