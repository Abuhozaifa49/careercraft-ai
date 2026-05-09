import { motion } from 'framer-motion'
import { ArrowRight, Bot, BriefcaseBusiness, Check, FileQuestion, FileText, Globe2, Image, MessageSquare, Presentation, ShieldCheck, Sparkles, Wand2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'

const tools = [
  ['Resume Builder', 'ATS resumes, AI summaries, PDF export.', FileText],
  ['Portfolio Generator', 'Responsive portfolio from resume data.', Globe2],
  ['AI Assistant', 'Academic answers with chat history.', MessageSquare],
  ['Assignment Generator', 'Structured assignments with references.', FileQuestion],
  ['PPT Generator', 'AI slides and .pptx downloads.', Presentation],
  ['Notes Generator', 'Short, detailed, and exam notes.', Bot],
  ['Interview Prep', 'Technical and HR preparation.', Sparkles],
  ['Career Assistant', 'Roadmaps and learning plans.', BriefcaseBusiness],
  ['AI Image Generator', 'Prompt-driven visual concepts.', Image],
]

const pricing = [
  ['Free', '$0', ['Resume Builder', 'AI Assistant', 'Notes Generator']],
  ['Pro', '$9', ['Unlimited AI tools', 'Portfolio Hosting', 'PPT Generation', 'Image Generation']],
  ['Enterprise', 'Custom', ['Team collaboration', 'Advanced analytics', 'Priority AI access']],
]

export function Home() {
  return (
    // <main className="page overflow-hidden">
    <main id="home" className="page overflow-hidden scroll-smooth">
      <section className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:px-8 lg:pt-20">
        <div className="absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="absolute right-0 top-32 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl" />
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="relative">
          <Badge>Premium Gemini-powered AI workspace</Badge>
          <h1 className="mt-6 max-w-5xl text-5xl font-semibold leading-tight tracking-normal text-white sm:text-6xl lg:text-7xl">
            Build Resumes, Generate Assignments, Create PPTs & Boost Your Career with <span className="bg-gradient-to-r from-cyan-200 via-blue-300 to-violet-300 bg-clip-text text-transparent">AI</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            CareerCraft AI helps students, developers, and professionals create smarter career content using powerful AI tools.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button variant="gradient" size="lg"><Link to="/signup" className="flex items-center gap-2">Start free <ArrowRight size={18} /></Link></Button>
            <Button variant="ghost" size="lg"><Link to="/ai-assistant">Try AI assistant</Link></Button>
          </div>
          
          <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-300">
            {['Typing AI workflows', 'Glassmorphism UI', 'Export-ready documents'].map((item) => (
              <span key={item} className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2">{item}</span>
            ))}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.1 }} className="relative">
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-cyan-400/20 to-violet-500/20 blur-3xl" />
          <Card className="relative overflow-hidden p-4">
            <div className="rounded-2xl border border-white/10 bg-slate-950/90 p-5">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">AI command center</p>
                  <p className="text-3xl font-semibold text-white">CareerCraft</p>
                </div>
                <Wand2 className="text-cyan-200" />
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <p className="text-sm text-cyan-100">Generate a final year project portfolio and interview prep</p>
                <div className="mt-4 space-y-3">
                  <div className="skeleton h-4 w-3/4 rounded-full" />
                  <div className="skeleton h-4 w-full rounded-full" />
                  <div className="skeleton h-4 w-5/6 rounded-full" />
                </div>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {['Resume score 94%', 'PPT ready', 'Portfolio live', 'Interview kit'].map((item) => (
                  <div key={item} className="rounded-xl border border-white/10 bg-white/[0.05] p-4 text-sm text-slate-200">{item}</div>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>
      </section>

      <section id="tools" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Badge>AI tools</Badge>
        <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Launch every career workflow from one place.</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map(([title, text, Icon], index) => (
            <motion.div key={title} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.03 }}>
              <Card className="group relative h-full overflow-hidden hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-white/[0.08]">
                <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br from-cyan-400/20 to-violet-500/20 blur-2xl transition group-hover:scale-125" />
                <Icon className="relative mb-5 text-cyan-200" />
                <h3 className="relative text-lg font-semibold text-white">{title}</h3>
                <p className="relative mt-3 text-sm leading-6 text-slate-400">{text}</p>
                <Button className="relative mt-5" variant="ghost" size="sm">Quick launch</Button>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-4">
          {['ATS optimization', 'AI portfolio generation', 'Study assistant', 'Image generation'].map((item) => (
            <Card key={item} className="hover:border-violet-300/30 hover:bg-white/[0.08]">
              <ShieldCheck className="mb-4 text-violet-200" />
              <h3 className="font-semibold text-white">{item}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">Premium AI workflows with responsive layouts, exports, and polished dark-mode UX.</p>
            </Card>
          ))}
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Badge>Pricing</Badge>
        <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Simple plans for a serious AI workspace.</h2>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {pricing.map(([name, price, items], index) => (
            <Card key={name} className={`relative ${index === 1 ? 'border-cyan-300/30 bg-cyan-300/[0.07]' : ''}`}>
              {index === 1 && <span className="absolute right-5 top-5 rounded-full bg-cyan-300/10 px-3 py-1 text-xs text-cyan-100">Popular</span>}
              <h3 className="text-xl font-semibold text-white">{name}</h3>
              <p className="mt-4 text-4xl font-semibold text-white">{price}</p>
              <div className="mt-6 space-y-3">
                {items.map((item) => <p key={item} className="flex gap-2 text-sm text-slate-300"><Check size={16} className="text-cyan-200" /> {item}</p>)}
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        {['Is CareerCraft AI free?', 'Can I export resumes as PDF?', 'Can AI generate assignments?', 'Can I create PPT presentations?', 'Does AI Assistant support coding questions?'].map((q) => (
          <details key={q} className="group border-b border-white/10 py-5">
            <summary className="cursor-pointer text-lg font-semibold text-white transition group-open:text-cyan-100">{q}</summary>
            <p className="mt-3 text-slate-400">Yes. CareerCraft AI gives you editable AI outputs, export-ready documents, and practical coding or career guidance depending on the tool you open.</p>
          </details>
        ))}
      </section>

      <section id="about" className="mx-auto grid max-w-7xl gap-6 px-4 py-16 sm:px-6 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
        <div>
          <Badge>About</Badge>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">A career productivity OS for ambitious builders.</h2>
          <p className="mt-4 leading-7 text-slate-400">CareerCraft AI combines document generation, portfolio publishing, interview practice, and career planning into one luxury AI SaaS experience.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {['Students', 'Freelancers', 'Recruiter showcase'].map((item) => <Card key={item}><Sparkles className="mb-4 text-cyan-200" /><p className="font-semibold text-white">{item}</p></Card>)}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-12 sm:px-6 lg:grid-cols-3 lg:px-8">
        {[
          ['CareerCraft AI helped me create a professional resume and portfolio within minutes.', 'Full Stack Developer Student'],
          ['The assignment and PPT tools made my final-year submission workflow feel organized and premium.', 'Computer Science Student'],
          ['I used the interview prep cards before campus placements and finally had structured answers ready.', 'MERN Stack Intern'],
        ].map(([quote, role]) => (
          <Card key={quote}><p className="text-lg font-medium text-white">"{quote}"</p><p className="mt-4 text-sm text-slate-400">— {role}</p></Card>
        ))}
      </section>
    </main>
  )
}
