import React, { useMemo } from 'react'
import { CHUNK_SIZE, TILE_SIZE } from './const'
import type { Chunk } from './state'

export interface ChunkContainerProps {
  chunk: Chunk
}

export const ChunkContainer = React.memo(
  function ChunkContainer({ chunk }: ChunkContainerProps) {
    const transform = useMemo(() => {
      const translate = chunk.position.mul(
        CHUNK_SIZE * TILE_SIZE,
      )
      return `translate(${translate.x}, ${translate.y})`
    }, [chunk.position])

    const tiles = useMemo(
      () =>
        chunk.tiles.map((tile, index) => {
          const x = index % CHUNK_SIZE
          const y = Math.floor(index / CHUNK_SIZE)
          return (
            <rect
              key={index}
              width={TILE_SIZE}
              height={TILE_SIZE}
              fill={tile.color}
              transform={`translate(${x * TILE_SIZE}, ${y * TILE_SIZE})`}
            />
          )
        }),
      [chunk.tiles],
    )

    return <g transform={transform}>{tiles}</g>
  },
)
