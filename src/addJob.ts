import type { AppState, Job, JobId } from './state'

export function addJob(
  draft: AppState,
  callback: (id: JobId) => Job,
): void {
  const id: JobId = `job-${draft.nextJobId++}`
  draft.jobs[id] = callback(id)
}
