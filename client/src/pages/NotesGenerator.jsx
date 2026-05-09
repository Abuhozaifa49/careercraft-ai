import { useState } from 'react'
import toast from 'react-hot-toast'
import { Sparkles } from 'lucide-react'
import { api } from '../lib/api'
import { AIPageShell } from '../components/ai/AIPageShell'
import { LoadingPanel } from '../components/ai/LoadingPanel'
import { RichPreview } from '../components/ai/RichPreview'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'

export function NotesGenerator() {
  const [form, setForm] = useState({ topic: 'Database Normalization', subject: 'DBMS', mode: 'Exam preparation' })
  const [notes, setNotes] = useState('')
  const [loading, setLoading] = useState(false)

  const generate = async () => {
    setLoading(true)
    try {
      const { data } = await api.post('/notes/generate', form)
      setNotes(data.notes)
      toast.success('Notes generated')
    } catch {
      setNotes(`# ${form.topic} Notes\n- Definition\n- Important concepts\n- Examples\n- Exam tips\n- Quick revision summary`)
      toast.success('Demo notes generated')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AIPageShell badge="AI Notes Generator" title="Turn topics into exam-ready notes." description="Generate short notes, detailed notes, or revision sheets with copy and PDF export.">
      <div className="grid gap-6 xl:grid-cols-[380px_1fr]">
        <Card className="space-y-4">
          <Input value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} placeholder="Generate exam notes for Operating System" />
          <Input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="Subject, e.g. DBMS or Computer Networks" />
          <select className="h-11 w-full rounded-xl border border-white/10 bg-black/30 px-3 text-sm text-slate-100" value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value })}>
            <option>Short notes</option><option>Detailed notes</option><option>Exam preparation</option>
          </select>
          <Button className="w-full" variant="gradient" onClick={generate}><Sparkles size={16} /> Generate notes</Button>
        </Card>
        {loading ? <Card><LoadingPanel /></Card> : <RichPreview title="Notes Preview" content={notes} />}
      </div>
    </AIPageShell>
  )
}
