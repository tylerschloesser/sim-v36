import clsx from 'clsx'

export type AppCanvasContainerProps =
  React.PropsWithChildren<{
    canvasRef: React.RefObject<HTMLDivElement | null>
    className?: string
  }>

export function AppCanvasContainer({
  canvasRef,
  className,
  children,
}: AppCanvasContainerProps) {
  return (
    <div
      ref={canvasRef}
      className={clsx(className, 'select-none')}
    >
      {children}
    </div>
  )
}
