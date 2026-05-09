import { useState } from 'react'
import toast from 'react-hot-toast'
import { MessageSquare, Sparkles } from 'lucide-react'
import { api } from '../lib/api'
import { AIPageShell } from '../components/ai/AIPageShell'
import { LoadingPanel } from '../components/ai/LoadingPanel'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { Badge } from '../components/ui/Badge'

export function InterviewPrep() {
  const [form, setForm] = useState({ role: 'MERN Stack Developer', difficulty: 'Intermediate', category: 'Technical + HR' })
  const [prep, setPrep] = useState(null)
  const [active, setActive] = useState(0)
  const [loading, setLoading] = useState(false)

  const generate = async () => {
    setLoading(true)
    try {
      const { data } = await api.post('/interview/generate', form)
      setPrep(data)
      toast.success('Interview prep generated')
    } catch {
      setPrep({ role: form.role, questions: [
        { question: 'Explain your best project.', answer: 'Describe the problem, stack, decisions, impact, and lessons learned.', type: 'HR' },
        { question: 'How does JWT authentication work?', answer: 'JWT signs user identity, client stores token, protected routes verify it on requests.', type: 'Technical' },
      ] })
      toast.success('Demo prep generated')
    } finally {
      setLoading(false)
    }
  }

  const questions = prep?.questions || []

  return (
    <AIPageShell badge="AI Interview Prep" title="Practice technical and HR interviews." description="Generate role-specific questions, model answers, categories, and mock interview cards.">
      <div className="grid gap-6 xl:grid-cols-[360px_1fr]">
        <Card className="space-y-4">
          <Input value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} placeholder="Create interview questions for Node.js" />
          <select className="h-11 w-full rounded-xl border border-white/10 bg-black/30 px-3 text-sm text-slate-100" value={form.difficulty} onChange={(e) => setForm({ ...form, difficulty: e.target.value })}>
            <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
          </select>
          <select className="h-11 w-full rounded-xl border border-white/10 bg-black/30 px-3 text-sm text-slate-100" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            <option>Technical + HR</option><option>Technical</option><option>HR</option><option>Projects</option>
          </select>
          <Button className="w-full" variant="gradient" onClick={generate}><Sparkles size={16} /> Generate prep</Button>
        </Card>
        <Card>
          {loading ? <LoadingPanel /> : (
            <div>
              <h2 className="text-xl font-semibold text-white">{prep?.role || 'Mock interview room'}</h2>
              <div className="mt-5 grid gap-4 lg:grid-cols-[260px_1fr]">
                <div className="space-y-2">
                  {questions.map((item, index) => (
                    <button key={item.question} onClick={() => setActive(index)} className={`w-full rounded-xl border p-3 text-left text-sm transition ${active === index ? 'border-cyan-300/30 bg-cyan-300/10 text-cyan-50' : 'border-transparent bg-white/[0.05] text-slate-300 hover:border-white/10 hover:bg-white/10 hover:text-white'}`}>
                      {item.question}
                    </button>
                  ))}
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-5">
                  {questions[active] ? (
                    <>
                      <Badge>{questions[active].type}</Badge>
                      <h3 className="mt-4 text-2xl font-semibold text-white">{questions[active].question}</h3>
                      <p className="mt-4 leading-7 text-slate-300">{questions[active].answer}</p>
                    </>
                  ) : (
                    <div className="grid min-h-64 place-items-center text-center">
                      <div>
                        <MessageSquare className="mx-auto mb-4 text-cyan-200" size={34} />
                        <h3 className="text-xl font-semibold text-white">Start a mock interview</h3>
                        <p className="mt-2 text-slate-400">Try “Create MERN Stack Developer questions” or “Generate HR answers for freshers”.</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>
    </AIPageShell>
  )
}
