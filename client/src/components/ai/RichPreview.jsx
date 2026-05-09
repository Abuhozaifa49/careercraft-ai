import { Copy, Download } from 'lucide-react'
import toast from 'react-hot-toast'
import html2pdf from 'html2pdf.js'
import { useRef } from 'react'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'

export function RichPreview({ title = 'AI Output', content, children }) {
  const ref = useRef(null)

  const copy = async () => {
    await navigator.clipboard.writeText(typeof content === 'string' ? content : ref.current?.innerText || '')
    toast.success('Copied to clipboard')
  }

  const pdf = () => {
    html2pdf().set({ filename: `${title.replace(/\s+/g, '-')}.pdf`, margin: 0.45, html2canvas: { scale: 2 } }).from(ref.current).save()
  }

  return (
    <Card className="min-h-[360px]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-white">{title}</h2>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={copy}><Copy size={15} /> Copy</Button>
          <Button variant="ghost" size="sm" onClick={pdf}><Download size={15} /> PDF</Button>
        </div>
      </div>
      <div ref={ref} className="rounded-xl bg-white p-5 text-sm leading-7 text-slate-900">
        {children || <FormattedText text={content || '# Ready when you are\n- Generate polished AI content from the form on the left.\n- Preview it here with clean formatting.\n- Copy it or export it as a PDF for submissions and sharing.'} />}
      </div>
    </Card>
  )
}

export function FormattedText({ text }) {
  return (
    <div className="space-y-3">
      {String(text).split('\n').filter(Boolean).map((line, index) => {
        if (line.startsWith('#')) return <h3 key={index} className="text-lg font-bold">{line.replace(/^#+\s*/, '')}</h3>
        if (line.startsWith('-')) return <p key={index} className="pl-3">• {line.replace(/^-\s*/, '')}</p>
        if (line.startsWith('```')) return null
        return <p key={index}>{line}</p>
      })}
    </div>
  )
}
