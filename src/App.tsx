import clsx from 'clsx'
import { AppCanvas } from './AppCanvas'
import { AppCanvasContainer } from './AppCanvasContainer'
import { AppHeader } from './AppHeader'

export function App() {
  return (
    <div className={clsx('min-h-svh', 'flex flex-col')}>
      <AppHeader />
      <AppCanvasContainer>
        <AppCanvas />
      </AppCanvasContainer>
    </div>
  )
}
