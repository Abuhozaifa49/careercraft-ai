import { cn } from '../../lib/utils'

export function Button({ className, variant = 'primary', size = 'md', ...props }) {
  const variants = {
    primary: 'border border-cyan-300/30 bg-cyan-300/10 text-cyan-50 hover:bg-cyan-300/15 hover:text-white shadow-glow',
    gradient: 'bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 text-white hover:brightness-110',
    ghost: 'bg-white/5 text-slate-100 hover:bg-white/10 hover:text-white border border-white/10',
    danger: 'bg-rose-500/90 text-white hover:bg-rose-500',
  }
  const sizes = {
    sm: 'h-9 px-3 text-sm',
    md: 'h-11 px-5 text-sm',
    lg: 'h-12 px-6 text-base',
    icon: 'h-10 w-10 p-0',
  }
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition duration-200 disabled:pointer-events-none disabled:opacity-50',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  )
}
