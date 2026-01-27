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
      console.log(e)
      setState((draft) => {
        draft.pointer = new Vec2(e.clientX, e.clientY)
      })
    },
    [setState],
  )

  useEventListener('pointermove', onPointerMove, {
    target: canvasRef,
  })
}
