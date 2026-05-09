import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'

export function NotFound() {
  return (
    <main className="page grid min-h-[calc(100vh-4rem)] place-items-center px-4 text-center">
      <div>
        <p className="text-sm font-semibold text-cyan-200">404</p>
        <h1 className="mt-3 text-5xl font-semibold text-white">Page not found</h1>
        <p className="mt-4 text-slate-400">This route does not exist in the CareerCraft workspace.</p>
        <Button className="mt-8" variant="gradient"><Link to="/">Back home</Link></Button>
      </div>
    </main>
  )
}
