import clsx from 'clsx'
import { useRef } from 'react'
import { useImmer } from 'use-immer'
import { AppCanvas } from './AppCanvas'
import { AppCanvasContainer } from './AppCanvasContainer'
import { AppFooter } from './AppFooter'
import { AppHeader } from './AppHeader'
import { initState, type AppState } from './state'
import { usePointer } from './usePointer'

export function App() {
  const [state, setState] = useImmer<AppState>(initState)
  const canvasRef = useRef<HTMLDivElement>(null)
  usePointer({ canvasRef, setState })
  return (
    <div
      className={clsx(
        'min-h-svh',
        'flex flex-col',
        'divide-y divide-black',
      )}
    >
      <AppHeader />
      <AppCanvasContainer
        canvasRef={canvasRef}
        className={clsx('w-full aspect-video')}
      >
        <AppCanvas state={state} />
      </AppCanvasContainer>
      <AppFooter />
    </div>
  )
}
