import { TILE_SIZE } from './const'
import { getSize, isBuildValid } from './entity'
import type { AppState } from './state'

export interface BuildContainerProps {
  state: AppState
}

export function BuildContainer({
  state,
}: BuildContainerProps) {
  if (!state.pointer || !state.build) {
    return null
  }
  const size = getSize(state.build.type)

  const position = state.pointer.position
    .sub(state.viewport.div(2))
    .div(TILE_SIZE)
    .add(state.camera)
    .sub(size.div(2))
    .map(Math.round)

  const translate = position.mul(TILE_SIZE)

  const valid = isBuildValid(state, position, size)

  const fill = valid
    ? 'rgba(0, 255, 0, 0.2)'
    : 'rgba(255, 0, 0, 0.2)'

  return (
    <g>
      <rect
        transform={`translate(${translate.x}, ${translate.y})`}
        width={size.x * TILE_SIZE}
        height={size.y * TILE_SIZE}
        fill={fill}
      />
    </g>
  )
}
