import { useState } from 'react'
import toast from 'react-hot-toast'
import { Download, Presentation, Sparkles } from 'lucide-react'
import { api } from '../lib/api'
import { AIPageShell } from '../components/ai/AIPageShell'
import { LoadingPanel } from '../components/ai/LoadingPanel'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'

export function PptGenerator() {
  const [form, setForm] = useState({ topic: 'Cloud Computing', slideCount: '6', theme: 'Midnight Gradient' })
  const [deck, setDeck] = useState(null)
  const [loading, setLoading] = useState(false)

  const generate = async () => {
    setLoading(true)
    try {
      const { data } = await api.post('/ppt/generate', form)
      setDeck(data)
      toast.success('Presentation generated')
    } catch {
      setDeck({
        title: form.topic,
        slides: [
          { title: 'Introduction', bullets: [`What is ${form.topic}?`, 'Why it matters', 'Learning goals'] },
          { title: 'Core Ideas', bullets: ['Definition', 'Architecture', 'Benefits'] },
          { title: 'Summary', bullets: ['Key takeaways', 'Use cases', 'Future scope'] },
        ],
      })
      toast.success('Demo presentation generated')
    } finally {
      setLoading(false)
    }
  }

  const download = async () => {
    const response = await api.post('/ppt/download', deck || form, { responseType: 'blob' })
    const url = URL.createObjectURL(response.data)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `${(deck?.title || form.topic).replace(/\s+/g, '-')}.pptx`
    anchor.click()
    URL.revokeObjectURL(url)
  }

  return (
    <AIPageShell badge="AI PPT Generator" title="Create editable presentation decks." description="Generate slide titles, bullet content, summaries, thumbnails, and downloadable PowerPoint files.">
      <div className="grid gap-6 xl:grid-cols-[380px_1fr]">
        <Card className="space-y-4">
          <Input value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} placeholder="Create PPT about Machine Learning" />
          <select className="h-11 w-full rounded-xl border border-white/10 bg-black/30 px-3 text-sm text-slate-100" value={form.slideCount} onChange={(e) => setForm({ ...form, slideCount: e.target.value })}>
            <option>4</option><option>6</option><option>8</option><option>10</option>
          </select>
          <select className="h-11 w-full rounded-xl border border-white/10 bg-black/30 px-3 text-sm text-slate-100" value={form.theme} onChange={(e) => setForm({ ...form, theme: e.target.value })}>
            <option>Midnight Gradient</option><option>Apple Clean</option><option>Linear Focus</option>
          </select>
          <Button className="w-full" variant="gradient" onClick={generate}><Sparkles size={16} /> Generate PPT</Button>
          <Button className="w-full" variant="ghost" disabled={!deck} onClick={download}><Download size={16} /> Download .pptx</Button>
        </Card>
        <Card>
          {loading ? <LoadingPanel /> : (
            <div>
              <h2 className="text-xl font-semibold text-white">{deck?.title || 'AI presentation preview'}</h2>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {(deck?.slides || [
                  { title: 'Machine Learning Overview', bullets: ['Problem statement', 'Real-world applications', 'Learning goals'] },
                  { title: 'Core Concepts', bullets: ['Models and datasets', 'Training workflow', 'Evaluation metrics'] },
                  { title: 'CareerCraft Summary', bullets: ['Key takeaways', 'Project ideas', 'Next steps'] },
                ]).map((slide, index) => (
                  <div key={`${slide.title}-${index}`} className="aspect-video rounded-xl border border-white/10 bg-gradient-to-br from-slate-950 to-blue-950 p-4">
                    <p className="text-xs text-cyan-200">Slide {index + 1}</p>
                    <h3 className="mt-2 text-lg font-semibold text-white">{slide.title}</h3>
                    <ul className="mt-3 list-disc space-y-1 pl-4 text-xs text-slate-300">
                      {(slide.bullets || []).map((bullet) => <li key={bullet}>{bullet}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
              {!deck && <p className="mt-4 flex items-center gap-2 text-sm text-slate-400"><Presentation size={16} /> Example thumbnails are shown until you generate a custom deck.</p>}
            </div>
          )}
        </Card>
      </div>
    </AIPageShell>
  )
}
