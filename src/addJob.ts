import type { AppState, Job, JobId } from './state'

export function addJob(
  draft: AppState,
  callback: (id: JobId) => Job,
): Job {
  const id: JobId = `job-${draft.nextJobId++}`
  const job = callback(id)
  draft.jobs[id] = job
  return job
}
