import type { AppState } from './state'

export function tick(draft: AppState): void {
  draft.tick += 1
}
