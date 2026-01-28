import { useMemo } from 'react'
import { TILE_SIZE } from './const'
import type { AppState } from './state'

export interface PointerContainerProps {
  state: AppState
}

export function PointerContainer({
  state,
}: PointerContainerProps) {
  const position = useMemo(() => {
    if (!state.pointer) {
      return null
    }
    return state.pointer.position
      .sub(state.viewport.div(2))
      .div(TILE_SIZE)
      .add(state.camera)
  }, [state.pointer, state.camera, state.viewport])

  if (!position) {
    return null
  }

  const translate = position.mul(TILE_SIZE)
  const floor = position.map(Math.floor).mul(TILE_SIZE)

  return (
    <g>
      <rect
        transform={`translate(${floor.x}, ${floor.y})`}
        width={TILE_SIZE}
        height={TILE_SIZE}
        fill="rgba(255, 0, 0, 0.2)"
      />
      <circle
        transform={`translate(${translate.x}, ${translate.y})`}
        r={10}
        fill="red"
      />
    </g>
  )
}
