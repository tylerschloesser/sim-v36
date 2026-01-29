import { useEventListener } from 'ahooks'
import { useCallback } from 'react'
import invariant from 'tiny-invariant'
import type { Updater } from 'use-immer'
import { addJob } from './addJob'
import { TILE_SIZE } from './const'
import { getSize, isBuildValid } from './entity'
import { getPointerHit } from './pointer'
import type { AppState, Entity, EntityId } from './state'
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
            const id: EntityId = `entity-${draft.nextEntityId++}`
            invariant(!draft.entities[id])
            let entity: Entity
            switch (draft.build.type) {
              case 'home': {
                entity = {
                  id,
                  type: 'home',
                  position: entityPosition,
                  size: entitySize,
                  inventory: {},
                }
                break
              }
              default: {
                invariant(false)
              }
            }
            draft.entities[id] = entity
          }
        } else {
          const hit = getPointerHit(draft, position)
          if (hit?.entity?.type === 'tree') {
            addJob(draft, hit.entity.id)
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
