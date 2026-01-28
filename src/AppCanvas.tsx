import { useMemo } from 'react'
import { TILE_SIZE } from './const'
import type { AppState } from './state'

export interface AppCanvasProps {
  state: AppState
}

export function AppCanvas({ state }: AppCanvasProps) {
  return (
    <svg className="w-full h-full">
      <Grid state={state} />
      {state.pointer && (
        <circle
          cx={state.pointer.position.x}
          cy={state.pointer.position.y}
          r={10}
          fill="red"
        />
      )}
    </svg>
  )
}

interface GridProps {
  state: AppState
}

function Grid({ state }: GridProps) {
  const transform = useMemo(() => {
    const translate = state.camera.mul(-TILE_SIZE)
    return `translate(${translate.x}, ${translate.y})`
  }, [state.camera])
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
