import { useRafInterval, useSize } from 'ahooks'
import clsx from 'clsx'
import { useCallback, useEffect, useRef } from 'react'
import { useImmer } from 'use-immer'
import { AppCanvas } from './AppCanvas'
import { AppCanvasContainer } from './AppCanvasContainer'
import { AppFooter } from './AppFooter'
import { AppHeader } from './AppHeader'
import { TICK_INTERVAL } from './const'
import { initState, type AppState } from './state'
import { tick } from './tick'
import { usePointer } from './usePointer'
import { Vec2 } from './vec2'

export function App() {
  const [state, setState] = useImmer<AppState>(initState)
  const canvasRef = useRef<HTMLDivElement>(null)
  usePointer({ canvasRef, setState })

  const viewport = useSize(canvasRef)
  useEffect(() => {
    setState((draft) => {
      draft.viewport = viewport
        ? new Vec2(viewport.width, viewport.height)
        : Vec2.ZERO
    })
  }, [viewport, setState])

  useRafInterval(
    useCallback(() => setState(tick), [setState]),
    TICK_INTERVAL,
  )

  return (
    <div
      className={clsx(
        'min-h-svh',
        'flex flex-col',
        'divide-y divide-black',
      )}
    >
      <AppHeader state={state} />
      <AppCanvasContainer
        canvasRef={canvasRef}
        className={clsx('w-full aspect-video')}
      >
        <AppCanvas state={state} />
      </AppCanvasContainer>
      <AppFooter state={state} setState={setState} />
    </div>
  )
}
