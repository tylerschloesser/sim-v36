export type AppCanvasContainerProps =
  React.PropsWithChildren<unknown>

export function AppCanvasContainer({
  children,
}: AppCanvasContainerProps) {
  return <div>{children}</div>
}
