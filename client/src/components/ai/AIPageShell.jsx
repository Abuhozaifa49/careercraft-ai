import { motion } from 'framer-motion'
import { Badge } from '../ui/Badge'

export function AIPageShell({ badge, title, description, action, children }) {
  return (
    <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
      <div className="mb-6 flex flex-col justify-between gap-4 xl:flex-row xl:items-end">
        <div>
          <Badge>{badge}</Badge>
          <h1 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">{title}</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400 sm:text-base">{description}</p>
        </div>
        {action}
      </div>
      {children}
    </motion.div>
  )
}
