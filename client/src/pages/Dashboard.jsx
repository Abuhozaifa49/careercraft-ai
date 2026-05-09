import { Link } from 'react-router-dom'
import { Activity, ArrowRight, Download, FileText, Globe2, MessageSquare, Presentation, Sparkles, TrendingUp } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'

const stats = [
  ['Resume score', '94%', TrendingUp],
  ['Portfolio views', '1.8k', Globe2],
  ['AI suggestions', '28', Sparkles],
  ['PDF exports', '12', Download],
  ['Study sessions', '7', MessageSquare],
  ['PPT decks', '4', Presentation],
]

export function Dashboard() {
  return (
    <div>
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <Badge>Dashboard</Badge>
          <h1 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Your career command center.</h1>
          <p className="mt-2 text-slate-400">Track resume quality, publish portfolio updates, and keep recent activity organized.</p>
        </div>
        <Button variant="gradient"><Link to="/resume-builder" className="flex items-center gap-2">Build resume <ArrowRight size={16} /></Link></Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        {stats.map(([label, value, Icon]) => (
          <Card key={label}>
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">{label}</p>
              <Icon size={18} className="text-cyan-200" />
            </div>
            <p className="mt-4 text-3xl font-semibold text-white">{value}</p>
          </Card>
        ))}
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
        <Card>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-white">Resume analytics</h2>
            <FileText className="text-violet-200" />
          </div>
          {['ATS keywords', 'Action verbs', 'Quantified impact', 'Portfolio completeness'].map((item, index) => (
            <div key={item} className="mb-4">
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-slate-300">{item}</span>
                <span className="text-slate-400">{[92, 88, 76, 84][index]}%</span>
              </div>
              <div className="h-2 rounded-full bg-white/10">
                <div className="h-2 rounded-full bg-gradient-to-r from-cyan-300 to-violet-500" style={{ width: `${[92, 88, 76, 84][index]}%` }} />
              </div>
            </div>
          ))}
        </Card>
        <Card>
          <h2 className="mb-5 text-xl font-semibold text-white">Recent activity</h2>
          {['Generated interview questions', 'Exported Software Engineer Resume', 'Created AI assignment draft', 'Built PPT outline', 'Updated portfolio hero', 'Saved career roadmap'].map((item) => (
            <div key={item} className="mb-4 flex gap-3">
              <span className="mt-1 grid h-8 w-8 place-items-center rounded-full bg-cyan-300/10 text-cyan-200"><Activity size={15} /></span>
              <div>
                <p className="text-sm text-slate-200">{item}</p>
                <p className="text-xs text-slate-500">Just now</p>
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  )
}
