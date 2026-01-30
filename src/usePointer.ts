import { useEventListener } from 'ahooks'
import { useCallback } from 'react'
import invariant from 'tiny-invariant'
import type { Updater } from 'use-immer'
import { addEntity } from './addEntity'
import { addJob } from './addJob'
import { TILE_SIZE } from './const'
import { getSize, isBuildValid } from './entity'
import { getPointerHit } from './pointer'
import type { AppState, HomeEntity } from './state'
import { screenToWorld } from './translate'
import { Vec2 } from './vec2'

export interface UsePointerArgs {
  canvasRef: React.RefObject<HTMLElement | null>
  setState: Updater<AppState>
}

export function usePointer({
  canvasRef,
  setState,
}: UsePointerArgs): void {
  const onPointerMove = useCallback(
    (e: PointerEvent) => {
      setState((draft) => {
        const position = new Vec2(e.clientX, e.clientY).sub(
          Vec2.fromElementTopLeft(canvasRef.current),
        )
        if (draft.pointer) {
          if (draft.pointer.down) {
            const delta = position.sub(
              draft.pointer.position,
            )
            draft.camera = draft.camera.sub(
              delta.div(TILE_SIZE),
            )
          }
          draft.pointer.position = position
        } else {
          draft.pointer = {
            position,
            down: false,
          }
        }
      })
    },
    [canvasRef, setState],
  )

  useEventListener('pointermove', onPointerMove, {
    target: document,
  })

  const onPointerLeave = useCallback(() => {
    setState((draft) => {
      draft.pointer = null
    })
  }, [setState])
  useEventListener('pointerleave', onPointerLeave, {
    target: document,
  })

  const onPointerDown = useCallback(
    (e: PointerEvent) => {
      setState((draft) => {
        const position = new Vec2(e.clientX, e.clientY).sub(
          Vec2.fromElementTopLeft(canvasRef.current),
        )
        if (draft.pointer) {
          draft.pointer.position = position
          draft.pointer.down = true
        } else {
          draft.pointer = {
            position,
            down: true,
          }
        }
      })
    },
    [canvasRef, setState],
  )
  useEventListener('pointerdown', onPointerDown, {
    target: canvasRef,
  })

  const onPointerUp = useCallback(
    (e: PointerEvent) => {
      setState((draft) => {
        const position = new Vec2(e.clientX, e.clientY).sub(
          Vec2.fromElementTopLeft(canvasRef.current),
        )
        if (draft.build) {
          const entitySize = getSize(draft.build.type)
          const entityPosition = screenToWorld(
            draft,
            position,
          )
            .sub(entitySize.div(2))
            .map(Math.round)
          if (
            isBuildValid(draft, entityPosition, entitySize)
          ) {
            addEntity(draft, (id) => {
              invariant(draft.build)
              switch (draft.build.type) {
                case 'home': {
                  return {
                    id,
                    type: 'home',
                    state: {
                      type: 'build',
                      jobIds: new Set(),
                    },
                    position: entityPosition,
                    size: entitySize,
                    inventory: {},
                    pending: {},
                  } satisfies HomeEntity
                }
                default: {
                  invariant(false)
                }
              }
            })
          }
        } else {
          const hit = getPointerHit(draft, position)
          switch (hit?.entity?.type) {
            case 'tree': {
              const entityId = hit.entity.id
              addJob(draft, (id) => ({
                id,
                type: 'gather-item',
                agentId: null,
                entityId,
                item: 'wood',
              }))
              break
            }
            case 'stone': {
              const entityId = hit.entity.id
              addJob(draft, (id) => ({
                id,
                type: 'gather-item',
                agentId: null,
                entityId,
                item: 'stone',
              }))
              break
            }
          }
        }
        if (draft.pointer) {
          draft.pointer.down = false
        }
      })
    },
    [canvasRef, setState],
  )
  useEventListener('pointerup', onPointerUp, {
    target: document,
  })
}
