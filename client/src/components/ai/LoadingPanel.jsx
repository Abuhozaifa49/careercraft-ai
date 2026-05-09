export function LoadingPanel() {
  return (
    <div className="space-y-3">
      <div className="skeleton h-5 w-2/3 rounded-full" />
      <div className="skeleton h-5 w-full rounded-full" />
      <div className="skeleton h-5 w-5/6 rounded-full" />
      <div className="skeleton h-28 w-full rounded-xl" />
    </div>
  )
}
