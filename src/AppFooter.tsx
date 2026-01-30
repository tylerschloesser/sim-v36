import clsx from 'clsx'
import React, { Fragment } from 'react'
import invariant from 'tiny-invariant'
import type { Updater } from 'use-immer'
import { inventoryCount } from './inventory'
import type { AppState, Item, JobType } from './state'

export interface AppFooterProps {
  state: AppState
  setState: Updater<AppState>
}

export const AppFooter = React.memo(function AppFooter({
  state,
  setState,
}: AppFooterProps) {
  const home = Object.values(state.entities)[0]
  invariant(home.type === 'home')

  return (
    <div className="grid grid-cols-3">
      <div>
        <div>Inventory</div>
        <div className={clsx('grid grid-cols-2')}>
          {Array.from(
            new Set([
              ...Object.keys(home.inventory),
              ...Object.keys(home.pending),
            ] as Item[]),
          ).map((item) => (
            <Fragment key={item}>
              <div>{item}</div>
              <div>
                {inventoryCount(home.inventory, item) +
                  inventoryCount(home.pending, item)}
              </div>
            </Fragment>
          ))}
        </div>
      </div>
      <div>
        <div>Build</div>
        <div>
          <button
            className="btn"
            disabled={state.build === null}
            onClick={() => {
              setState((draft) => {
                draft.build = null
              })
            }}
          >
            Cancel
          </button>
          <button
            className="btn"
            disabled={state.build !== null}
            onClick={() => {
              setState((draft) => {
                draft.build = {
                  type: 'home',
                }
              })
            }}
          >
            Home
          </button>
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
