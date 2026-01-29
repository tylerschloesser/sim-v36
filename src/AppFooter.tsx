import clsx from 'clsx'
import React, { Fragment } from 'react'
import invariant from 'tiny-invariant'
import type { AppState, JobType } from './state'

export interface AppFooterProps {
  state: AppState
}

export const AppFooter = React.memo(function AppFooter({
  state,
}: AppFooterProps) {
  const home = Object.values(state.entities)[0]
  invariant(home.type === 'home')

  return (
    <div className="grid grid-cols-2">
      <div>
        <div>Inventory</div>
        <div className={clsx('font-mono')}>
          {JSON.stringify(home.inventory)}
        </div>
      </div>
      <div>
        <div>Jobs</div>
        <JobsContainer jobs={state.jobs} />
      </div>
    </div>
  )
})

interface JobsContainerProps {
  jobs: AppState['jobs']
}

export const JobsContainer = React.memo(
  function JobsContainer({ jobs }: JobsContainerProps) {
    const jobsByType: Partial<
      Record<JobType, { count: number; assigned: number }>
    > = {}

    for (const job of Object.values(jobs)) {
      jobsByType[job.type] ??= { count: 0, assigned: 0 }
      jobsByType[job.type]!.count += 1
      if (job.agentId !== null) {
        jobsByType[job.type]!.assigned += 1
      }
    }

    return (
      <div className={clsx('grid grid-cols-3')}>
        <Fragment>
          <div>Type</div>
          <div>Count</div>
          <div>Assigned</div>
        </Fragment>
        {Object.entries(jobsByType).map(
          ([type, { count, assigned }]) => (
            <Fragment key={type}>
              <div>{type}</div>
              <div>{count}</div>
              <div>{assigned}</div>
            </Fragment>
          ),
        )}
      </div>
    )
  },
)
