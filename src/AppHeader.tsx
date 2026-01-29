import clsx from 'clsx'
import type { AppState } from './state'

interface AppHeaderProps {
  state: AppState
}

export function AppHeader({ state }: AppHeaderProps) {
  return <div className={clsx()}>Header {state.tick}</div>
}
