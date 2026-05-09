import { useState } from 'react'
import toast from 'react-hot-toast'
import { FileDown, FileQuestion, Sparkles } from 'lucide-react'
import { api } from '../lib/api'
import { downloadDocx } from '../lib/downloads'
import { AIPageShell } from '../components/ai/AIPageShell'
import { LoadingPanel } from '../components/ai/LoadingPanel'
import { RichPreview } from '../components/ai/RichPreview'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'

export function Assignments() {
  const [form, setForm] = useState({ topic: 'Artificial Intelligence in Education', subject: 'Computer Science', wordCount: '1200' })
  const [assignment, setAssignment] = useState(null)
  const [loading, setLoading] = useState(false)

  const generate = async () => {
    setLoading(true)
    try {
      const { data } = await api.post('/assignments/generate', form)
      setAssignment(data)
      toast.success('Assignment generated')
    } catch {
      setAssignment({
        title: `${form.topic} Assignment`,
        introduction: `${form.topic} is an important topic in ${form.subject}.`,
        explanation: ['It has practical applications, academic value, and real-world impact.', 'A strong assignment includes examples, analysis, and structured arguments.'],
        conclusion: 'This topic is valuable for academic and practical learning.',
        references: ['Course notes', 'Official documentation', 'Google Scholar'],
      })
      toast.success('Demo assignment generated')
    } finally {
      setLoading(false)
    }
  }

  const lines = assignment
    ? [`# ${assignment.title}`, assignment.introduction, ...(assignment.explanation || []), `Conclusion: ${assignment.conclusion}`, 'References:', ...(assignment.references || [])]
    : []

  return (
    <AIPageShell badge="AI Assignment Generator" title="Generate polished academic assignments." description="Create structured assignments with introduction, explanation, conclusion, references, PDF export, and DOCX download.">
      <div className="grid gap-6 xl:grid-cols-[380px_1fr]">
        <Card className="space-y-4">
          <Input value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} placeholder="Enter assignment topic, e.g. Generate DBMS assignment" />
          <Input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="Subject, e.g. Computer Science" />
          <select className="h-11 w-full rounded-xl border border-white/10 bg-black/30 px-3 text-sm text-slate-100" value={form.wordCount} onChange={(e) => setForm({ ...form, wordCount: e.target.value })}>
            <option>600</option><option>1000</option><option>1200</option><option>1800</option><option>2500</option>
          </select>
          <Button className="w-full" variant="gradient" onClick={generate}><Sparkles size={16} /> Generate assignment</Button>
          <Button className="w-full" variant="ghost" disabled={!assignment} onClick={() => downloadDocx('CareerCraft-Assignment.docx', lines)}><FileDown size={16} /> Download DOCX</Button>
        </Card>
        {loading ? <Card><LoadingPanel /></Card> : (
          <RichPreview title="Assignment Preview">
            {assignment ? (
              <div className="space-y-4">
                <h1 className="text-2xl font-bold">{assignment.title}</h1>
                <p>{assignment.introduction}</p>
                {(assignment.explanation || []).map((p) => <p key={p}>{p}</p>)}
                <h2 className="font-bold">Conclusion</h2>
                <p>{assignment.conclusion}</p>
                <h2 className="font-bold">References</h2>
                <ul className="list-disc pl-5">{(assignment.references || []).map((r) => <li key={r}>{r}</li>)}</ul>
              </div>
            ) : (
              <div className="grid min-h-72 place-items-center text-center">
                <div>
                  <FileQuestion className="mx-auto mb-4 text-blue-600" size={34} />
                  <h2 className="text-xl font-bold">Generate your first assignment</h2>
                  <p className="mt-2 max-w-md text-slate-600">Try “Write introduction about AI in education” or “Generate DBMS normalization assignment with references”.</p>
                </div>
              </div>
            )}
          </RichPreview>
        )}
      </div>
    </AIPageShell>
  )
}
