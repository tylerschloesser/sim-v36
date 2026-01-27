import { useEventListener } from 'ahooks'
import { useCallback } from 'react'
import type { Updater } from 'use-immer'
import type { AppState } from './state'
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
        draft.pointer = new Vec2(e.clientX, e.clientY).sub(
          Vec2.fromElementTopLeft(canvasRef.current),
        )
      })
    },
    [canvasRef, setState],
  )

  useEventListener('pointermove', onPointerMove, {
    target: canvasRef,
  })

  const onPointerLeave = useCallback(() => {
    setState((draft) => {
      draft.pointer = null
    })
  }, [setState])
  useEventListener('pointerleave', onPointerLeave, {
    target: canvasRef,
  })
}
