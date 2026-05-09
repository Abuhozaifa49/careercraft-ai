import { useState } from 'react'
import toast from 'react-hot-toast'
import { Compass, Sparkles } from 'lucide-react'
import { api } from '../lib/api'
import { AIPageShell } from '../components/ai/AIPageShell'
import { LoadingPanel } from '../components/ai/LoadingPanel'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { Textarea } from '../components/ui/Textarea'

export function CareerAssistant() {
  const [form, setForm] = useState({ goal: 'Full Stack Developer', skills: 'React, Node.js, MongoDB', experience: 'Final year student with two projects' })
  const [plan, setPlan] = useState(null)
  const [loading, setLoading] = useState(false)

  const generate = async () => {
    setLoading(true)
    try {
      const { data } = await api.post('/career/plan', form)
      setPlan(data)
      toast.success('Career roadmap generated')
    } catch {
      setPlan({
        headline: `Roadmap for ${form.goal}`,
        roles: ['Frontend Developer', 'MERN Developer', 'Product Engineer'],
        roadmap: ['Improve fundamentals', 'Ship portfolio projects', 'Practice DSA and interviews', 'Apply weekly with tailored resumes'],
        learning: ['React architecture', 'API design', 'MongoDB modeling', 'Cloud deployment'],
        resumeTips: ['Add metrics', 'Highlight deployed links', 'Use keywords from job descriptions'],
      })
      toast.success('Demo roadmap generated')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AIPageShell badge="AI Career Assistant" title="Personalized career guidance and roadmaps." description="Get career suggestions, skill roadmaps, learning recommendations, resume improvements, and target role ideas.">
      <div className="grid gap-6 xl:grid-cols-[380px_1fr]">
        <Card className="space-y-4">
          <Input value={form.goal} onChange={(e) => setForm({ ...form, goal: e.target.value })} placeholder="Suggest roadmap for Full Stack Developer" />
          <Input value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} placeholder="Current skills, e.g. React, Node.js, MongoDB" />
          <Textarea value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} placeholder="Describe projects, internships, or ask: How to become an AI Engineer?" />
          <Button className="w-full" variant="gradient" onClick={generate}><Compass size={16} /> Build roadmap</Button>
        </Card>
        <Card>
          {loading ? <LoadingPanel /> : plan ? (
            <div>
              <h2 className="text-2xl font-semibold text-white">{plan.headline}</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <PlanBlock title="Suggested Roles" items={plan.roles} />
                <PlanBlock title="Skill Roadmap" items={plan.roadmap} />
                <PlanBlock title="Learning Plan" items={plan.learning} />
                <PlanBlock title="Resume Tips" items={plan.resumeTips} />
              </div>
            </div>
          ) : (
            <div className="grid min-h-72 place-items-center text-center">
              <div>
                <Sparkles className="mx-auto mb-4 text-cyan-200" size={34} />
                <h2 className="text-xl font-semibold text-white">Build a personalized career roadmap</h2>
                <p className="mt-2 max-w-lg text-slate-400">Try “How to become an AI Engineer?” or “Suggest a 90-day roadmap for Full Stack Developer”.</p>
              </div>
            </div>
          )}
        </Card>
      </div>
    </AIPageShell>
  )
}

function PlanBlock({ title, items = [] }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
      <h3 className="font-semibold text-white">{title}</h3>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-300">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  )
}
