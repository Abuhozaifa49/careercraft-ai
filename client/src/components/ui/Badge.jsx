import { cn } from '../../lib/utils'

export function Badge({ className, ...props }) {
  return <span className={cn('rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-xs font-medium text-cyan-100', className)} {...props} />
}
