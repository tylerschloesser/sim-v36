import React from 'react'
import type { AppState } from './state'

export interface AppFooterProps {
  state: AppState
}

export const AppFooter = React.memo(function AppFooter({
  state,
}: AppFooterProps) {
  return (
    <div>
      Footer
      <div>{JSON.stringify(state.jobs)}</div>
    </div>
  )
})
