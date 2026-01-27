import clsx from 'clsx'

export type AppCanvasContainerProps =
  React.PropsWithChildren<{ className?: string }>

export function AppCanvasContainer({
  className,
  children,
}: AppCanvasContainerProps) {
  return <div className={clsx(className)}>{children}</div>
}
