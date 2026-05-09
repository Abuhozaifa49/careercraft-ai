import { useEffect, useMemo, useRef, useState } from 'react'
import toast from 'react-hot-toast'
import { Copy, Mic, Paperclip, Plus, Search, Send, Sparkles, Trash2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { api } from '../lib/api'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'

const starter = {
  id: crypto.randomUUID(),
  title: 'CareerCraft AI starter chat',
  messages: [],
}

const suggestions = [
  'Generate React interview questions',
  'Explain MongoDB aggregation',
  'Create AI assignment introduction',
  'Generate full-stack project ideas',
]

export function AIAssistant() {
  const [chats, setChats] = useState([starter])
  const [activeId, setActiveId] = useState(starter.id)
  const [query, setQuery] = useState('')
  const [subject, setSubject] = useState('Computer Science')
  const [input, setInput] = useState('Explain binary search with JavaScript code.')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  const active = chats.find((chat) => chat.id === activeId) || chats[0]
  const filtered = chats.filter((chat) => chat.title.toLowerCase().includes(query.toLowerCase()))

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [active?.messages, loading])

  const newChat = () => {
    const chat = { ...starter, id: crypto.randomUUID(), title: 'CareerCraft AI workspace chat', messages: starter.messages }
    setChats((items) => [chat, ...items])
    setActiveId(chat.id)
  }

  const deleteChat = (id) => {
    const next = chats.filter((chat) => chat.id !== id)
    setChats(next.length ? next : [starter])
    setActiveId((current) => (current === id ? (next[0]?.id || starter.id) : current))
  }

  const ask = async () => {
    const question = input.trim()
    if (!question) return

    const userMessage = { role: 'user', content: question, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    setInput('')
    setChats((items) => items.map((chat) => chat.id === activeId ? { ...chat, title: chat.title === 'CareerCraft AI workspace chat' || chat.title === 'CareerCraft AI starter chat' ? question.slice(0, 44) : chat.title, messages: [...chat.messages, userMessage] } : chat))
    setLoading(true)

    try {
      const { data } = await api.post('/assistant/ask', { question, subject })
      addAssistantMessage(data.answer)
    } catch {
      addAssistantMessage(`# Answer\n${question}\n\n- Identify the core concept.\n- Explain the steps clearly.\n- Add examples and code when useful.\n\n\`\`\`js\nfunction example() {\n  return "CareerCraft AI";\n}\n\`\`\``)
      toast.success('Demo answer generated')
    } finally {
      setLoading(false)
    }
  }

  const addAssistantMessage = (content) => {
    const message = { role: 'assistant', content, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    setChats((items) => items.map((chat) => chat.id === activeId ? { ...chat, messages: [...chat.messages, message] } : chat))
  }

  return (
    <div className="grid min-h-[calc(100vh-8rem)] gap-4 xl:grid-cols-[300px_1fr]">
      <Card className="no-print h-fit xl:sticky xl:top-20">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-lg font-semibold text-white">AI Assistant</h1>
          <Button size="icon" variant="ghost" onClick={newChat}><Plus size={17} /></Button>
        </div>
        <div className="mb-3 flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-black/30 px-3">
          <Search size={15} className="text-slate-500" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} className="w-full bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500" placeholder="Search chats" />
        </div>
        <div className="max-h-[55vh] space-y-2 overflow-y-auto pr-1">
          {filtered.map((chat) => (
            <button key={chat.id} onClick={() => setActiveId(chat.id)} className={`group flex w-full items-center justify-between gap-2 rounded-xl border p-3 text-left text-sm transition ${activeId === chat.id ? 'border-cyan-300/30 bg-cyan-300/10 text-cyan-50' : 'border-transparent bg-white/[0.04] text-slate-300 hover:border-white/10 hover:bg-white/10 hover:text-white'}`}>
              <span className="min-w-0 truncate">{chat.title}</span>
              <Trash2 size={14} className="shrink-0 opacity-0 transition group-hover:opacity-100" onClick={(e) => { e.stopPropagation(); deleteChat(chat.id) }} />
            </button>
          ))}
        </div>
      </Card>

      <Card className="relative flex min-h-[calc(100vh-8rem)] flex-col overflow-hidden p-0">
        <div className="border-b border-white/10 bg-white/[0.035] px-4 py-4 sm:px-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-cyan-100">CareerCraft AI</p>
              <h2 className="text-xl font-semibold text-white">Academic and career intelligence</h2>
            </div>
            <Input className="sm:max-w-64" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject, e.g. MERN Stack" />
          </div>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-4 py-5 sm:px-6">
          {active.messages.length === 0 && (
            <div className="grid min-h-[46vh] place-items-center text-center">
              <div className="max-w-2xl">
                <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-3xl border border-cyan-300/30 bg-cyan-300/10 text-cyan-100 shadow-[0_0_60px_rgba(34,211,238,0.18)]">
                  <Sparkles />
                </div>
                <h3 className="text-3xl font-semibold text-white">Ask CareerCraft AI anything</h3>
                <p className="mt-3 text-slate-400">Get help with assignments, coding questions, resume bullets, interview prep, and career roadmaps.</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {suggestions.map((item) => (
                    <button key={item} onClick={() => setInput(item)} className="rounded-2xl border border-white/10 bg-white/[0.045] p-4 text-left text-sm text-slate-300 transition hover:border-cyan-300/30 hover:bg-white/[0.08] hover:text-white">
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
          {active.messages.map((message, index) => (
            <motion.div key={`${message.time}-${index}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[92%] rounded-2xl border p-4 sm:max-w-[78%] ${message.role === 'user' ? 'border-blue-400/20 bg-blue-500/15 text-slate-100' : 'border-white/10 bg-white/[0.055] text-slate-200'}`}>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">{message.role === 'user' ? 'You' : 'CareerCraft AI'} · {message.time}</span>
                  {message.role === 'assistant' && <button onClick={() => { navigator.clipboard.writeText(message.content); toast.success('Copied response') }}><Copy size={14} className="text-slate-400 hover:text-white" /></button>}
                </div>
                <Markdown text={message.content} />
              </div>
            </motion.div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-4 text-cyan-100">
                <Sparkles className="mr-2 inline" size={15} /> AI is typing<span className="animate-pulse">...</span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="border-t border-white/10 bg-black/25 p-4">
          <div className="flex items-end gap-2 rounded-2xl border border-white/10 bg-slate-950/80 p-2">
            <Button variant="ghost" size="icon"><Paperclip size={17} /></Button>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ask() } }}
              className="max-h-36 min-h-11 flex-1 resize-none bg-transparent px-2 py-3 text-sm text-slate-100 outline-none placeholder:text-slate-500"
              placeholder="Ask CareerCraft AI anything..."
            />
            <Button variant="ghost" size="icon"><Mic size={17} /></Button>
            <Button variant="gradient" size="icon" onClick={ask} disabled={loading}><Send size={17} /></Button>
          </div>
        </div>
      </Card>
    </div>
  )
}

function Markdown({ text }) {
  const parts = useMemo(() => String(text).split(/(```[\s\S]*?```)/g), [text])
  return (
    <div className="space-y-3 text-sm leading-7">
      {parts.map((part, index) => {
        if (part.startsWith('```')) {
          const code = part.replace(/```[a-z]*\n?/i, '').replace(/```$/, '')
          return <pre key={index} className="overflow-x-auto rounded-xl border border-white/10 bg-black/50 p-4 text-xs text-cyan-100"><code>{code}</code></pre>
        }
        return part.split('\n').filter(Boolean).map((line, lineIndex) => {
          if (line.startsWith('#')) return <h3 key={`${index}-${lineIndex}`} className="text-base font-semibold text-white">{line.replace(/^#+\s*/, '')}</h3>
          if (line.startsWith('-')) return <p key={`${index}-${lineIndex}`} className="pl-3 text-slate-300">• {line.replace(/^-\s*/, '')}</p>
          return <p key={`${index}-${lineIndex}`} className="text-slate-300">{line}</p>
        })
      })}
    </div>
  )
}
