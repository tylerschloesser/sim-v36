import { useMemo } from 'react'
import { TILE_SIZE } from './const'
import type { AppState } from './state'

export interface GridContainerProps {
  state: AppState
}

export function GridContainer({
  state,
}: GridContainerProps) {
  const transform = useMemo(() => {
    const translate = state.camera
      .mul(-TILE_SIZE)
      .add(state.viewport.div(2))
    return `translate(${translate.x}, ${translate.y})`
  }, [state.camera, state.viewport])
  return (
    <g transform={transform}>
      <pattern
        id="grid-pattern"
        width={TILE_SIZE}
        height={TILE_SIZE}
        patternUnits="userSpaceOnUse"
      >
        <circle
          cx={TILE_SIZE / 2}
          cy={TILE_SIZE / 2}
          r={2}
          fill="lightgray"
        />
      </pattern>
      <rect
        width="100%"
        height="100%"
        fill="url(#grid-pattern)"
      />
    </g>
  )
}
