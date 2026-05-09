import { useState } from 'react'
import toast from 'react-hot-toast'
import { Download, Image, Sparkles } from 'lucide-react'
import { api } from '../lib/api'
import { AIPageShell } from '../components/ai/AIPageShell'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'

export function ImageGenerator() {
  const [prompt, setPrompt] = useState('Futuristic AI career workspace, luxury dark UI')
  const [style, setStyle] = useState('Cinematic SaaS')
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(false)

  const generate = async () => {
    setLoading(true)
    try {
      const { data } = await api.post('/images/generate', { prompt, style })
      setImages((current) => [...data.images, ...current])
      toast.success('Image concepts generated')
    } catch {
      toast.error('Image generation failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AIPageShell badge="AI Image Generator" title="Generate visual concepts for projects and portfolios." description="A Midjourney-inspired dark image workspace with prompt history, style controls, downloads, and responsive gallery cards.">
      <div className="grid gap-6 xl:grid-cols-[380px_1fr]">
        <Card className="h-fit space-y-4 xl:sticky xl:top-20">
          <Input value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Generate futuristic AI workspace" />
          <select className="h-11 w-full rounded-xl border border-white/10 bg-black/30 px-3 text-sm text-slate-100" value={style} onChange={(e) => setStyle(e.target.value)}>
            <option>Cinematic SaaS</option><option>Neon Portfolio</option><option>Apple Minimal</option><option>Framer Abstract</option>
          </select>
          <Button className="w-full" variant="gradient" onClick={generate} disabled={loading}><Sparkles size={16} /> {loading ? 'Generating...' : 'Generate images'}</Button>
        </Card>
        <div className="columns-1 gap-4 sm:columns-2 xl:columns-3">
          {loading && [1, 2, 3].map((item) => <div key={item} className="skeleton mb-4 h-64 break-inside-avoid rounded-2xl" />)}
          {images.length === 0 && !loading && (
            <Card className="grid min-h-80 place-items-center text-center">
              <div><Image className="mx-auto mb-4 text-cyan-200" /><h2 className="text-xl font-semibold text-white">Create your first AI visual</h2><p className="mt-2 text-slate-400">Try “Create modern portfolio banner” or “Generate futuristic AI workspace for a SaaS hero”.</p></div>
            </Card>
          )}
          {images.map((image) => (
            <div key={image.id} className="group relative mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-white/10 bg-white/[0.055]">
              <img src={image.url} alt={image.prompt} className="w-full transition duration-300 group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 transition group-hover:opacity-100">
                <p className="text-sm text-white">{image.prompt}</p>
                <a href={image.url} download="careercraft-ai-image.svg" className="mt-3 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-xs text-white hover:bg-white/15">
                  <Download size={14} /> Download
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AIPageShell>
  )
}
