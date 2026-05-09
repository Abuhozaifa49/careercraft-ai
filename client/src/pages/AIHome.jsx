import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Bot,
  BriefcaseBusiness,
  Check,
  FileQuestion,
  FileText,
  Globe2,
  Image,
  MessageSquare,
  Presentation,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'

const tools = [
  { title: 'Resume Builder', description: 'Craft ATS-friendly resumes with AI summaries, skills, sections, and PDF export.', to: '/resume-builder', icon: FileText, glow: 'from-cyan-300/30 to-blue-500/20' },
  { title: 'Portfolio Generator', description: 'Turn resume data into a polished responsive portfolio with projects and contact.', to: '/portfolio/demo', icon: Globe2, glow: 'from-blue-400/30 to-violet-500/20' },
  { title: 'Assignment Generator', description: 'Generate structured academic assignments with references, PDF, and DOCX export.', to: '/assignments', icon: FileQuestion, glow: 'from-emerald-300/25 to-cyan-500/20' },
  { title: 'PPT Generator', description: 'Create AI slide outlines, thumbnails, and downloadable PowerPoint decks.', to: '/ppt-generator', icon: Presentation, glow: 'from-amber-300/25 to-violet-500/20' },
  { title: 'AI Assistant', description: 'Ask academic questions and save beautifully formatted answer history.', to: '/ai-assistant', icon: MessageSquare, glow: 'from-cyan-300/25 to-violet-500/20' },
  { title: 'Notes Generator', description: 'Create short notes, detailed notes, and exam preparation sheets instantly.', to: '/notes-generator', icon: Bot, glow: 'from-fuchsia-300/25 to-blue-500/20' },
  { title: 'Interview Preparation', description: 'Practice technical, HR, project, and difficulty-based interview questions.', to: '/interview-prep', icon: Sparkles, glow: 'from-rose-300/25 to-violet-500/20' },
  { title: 'Career Assistant', description: 'Build role roadmaps, learning plans, skill suggestions, and resume guidance.', to: '/career-assistant', icon: BriefcaseBusiness, glow: 'from-sky-300/25 to-indigo-500/20' },
  { title: 'AI Image Generator', description: 'Generate visual concepts for portfolios, thumbnails, and project showcases.', to: '/image-generator', icon: Image, glow: 'from-fuchsia-300/25 to-cyan-500/20' },
]

const activity = [
  'Generated interview prep for MERN Stack Developer',
  'Created Cloud Computing PPT with 6 slides',
  'Saved 90-day AI Engineer roadmap',
  'Exported ATS Software Engineer Resume PDF',
]

const documents = ['MERN Stack Resume v2', 'AI in Education Assignment', 'Cyber Security PPT Deck', 'Operating System Exam Notes']

const pricing = [
  ['Free', '$0', ['Resume Builder', 'AI Assistant', 'Notes Generator']],
  ['Pro', '$9', ['Unlimited AI tools', 'Portfolio Hosting', 'PPT Generation', 'Image Generation']],
  ['Enterprise', 'Custom', ['Team collaboration', 'Advanced analytics', 'Priority AI access']],
]

const features = ['ATS optimization', 'AI portfolio generation', 'Study assistant', 'Image generation']

const faqs = [
  'Is CareerCraft AI free?',
  'Can I export resumes as PDF?',
  'Can AI generate assignments?',
  'Can I create PPT presentations?',
  'Does AI Assistant support coding questions?',
]

const testimonials = [
  ['CareerCraft AI helped me create a professional resume and portfolio within minutes.', 'Full Stack Developer Student'],
  ['The assignment and PPT tools made my final-year submission workflow feel organized and premium.', 'Computer Science Student'],
  ['I used the interview prep cards before campus placements and finally had structured answers ready.', 'MERN Stack Intern'],
]

// Typing animation component
function TypingText() {
  const roles = [
    'Full Stack Developer',
    'AI Enthusiast',
    'MERN Stack Developer',
    'BCA Final Year Student',
    'SaaS Builder',
  ]
  const [index, setIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[index]
    let timeout
    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 40)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setIndex((i) => (i + 1) % roles.length)
    }
    return () => clearTimeout(timeout)
  }, [displayed, deleting, index])

  return (
    <p className="mt-3 text-xl font-semibold text-cyan-300">
      {displayed}
      <span className="animate-pulse text-cyan-400">|</span>
    </p>
  )
}

export function AIHome() {
  const { user } = useApp()
  const name = user?.name?.split(' ')[0] || user?.username || 'Creator'

  return (
    <div className="space-y-6">
      {/* ── Hero / Dashboard ── */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] p-5 shadow-2xl backdrop-blur-xl sm:p-8"
      >
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute -right-20 top-8 h-72 w-72 rounded-full bg-violet-500/25 blur-3xl" />
        <div className="relative grid gap-8 lg:grid-cols-[1fr_360px] lg:items-center">
          <div>
            <Badge>AI Workspace</Badge>
            <h1 className="mt-5 text-4xl font-semibold leading-tight text-white sm:text-5xl">Welcome back, {name}</h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg">Build resumes, generate assignments, create PPTs and boost your career with AI.</p>
            <div className="mt-6 flex min-h-14 items-center gap-3 rounded-2xl border border-white/10 bg-black/30 px-4">
              <Search className="shrink-0 text-slate-500" size={19} />
              <input className="h-12 w-full bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500" placeholder="Search tools, AI prompts, assignments, PPTs, notes..." />
              <Sparkles className="hidden text-cyan-200 sm:block" size={18} />
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button variant="gradient"><Link to="/resume-builder" className="flex items-center gap-2">Build resume <ArrowRight size={16} /></Link></Button>
              <Button variant="ghost"><Link to="/ai-assistant">Ask AI</Link></Button>
              <Button variant="ghost"><Link to="/ppt-generator">Create PPT</Link></Button>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
            <p className="text-sm text-slate-400">Resume progress</p>
            <div className="mt-4 flex items-end justify-between">
              <p className="text-5xl font-semibold text-white">82%</p>
              <TrendingUp className="text-cyan-200" />
            </div>
            <div className="mt-5 h-3 rounded-full bg-white/10">
              <div className="h-3 w-[82%] rounded-full bg-gradient-to-r from-cyan-300 to-violet-500" />
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-400">Add one quantified project impact and publish your portfolio to complete the profile.</p>
          </div>
        </div>
      </motion.section>

      {/* ── AI Tools ── */}
      <section>
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-white">AI tools</h2>
            <p className="mt-1 text-sm text-slate-400">Everything opens from here. Fast, focused, and ready for real work.</p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {tools.map((tool, index) => (
            <motion.div key={tool.title} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.04 }} whileHover={{ y: -5 }}>
              <Link to={tool.to} className="group block h-full">
                <Card className="relative h-full overflow-hidden p-5 transition group-hover:border-cyan-300/30">
                  <div className={`absolute -right-14 -top-14 h-36 w-36 rounded-full bg-gradient-to-br ${tool.glow} blur-2xl transition group-hover:scale-125`} />
                  <div className="relative">
                    <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl border border-cyan-300/30 bg-cyan-300/10 text-cyan-100">
                      <tool.icon size={20} />
                    </div>
                    <h3 className="text-lg font-semibold text-white">{tool.title}</h3>
                    <p className="mt-3 min-h-20 text-sm leading-6 text-slate-400">{tool.description}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-100">Open tool <ArrowRight size={15} /></span>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Recent Activity ── */}
      <section className="grid gap-4 xl:grid-cols-[1fr_1fr_1fr]">
        <Card>
          <h2 className="text-xl font-semibold text-white">Recent activity</h2>
          <div className="mt-4 space-y-3">
            {activity.map((item) => <div key={item} className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-sm text-slate-300">{item}</div>)}
          </div>
        </Card>
        <Card>
          <h2 className="text-xl font-semibold text-white">AI suggestions</h2>
          <div className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
            <p>Add stronger metrics to your internship experience: users served, load-time gains, or API response improvements.</p>
            <p>Create a PPT from your final-year project abstract with architecture and future scope slides.</p>
            <p>Generate exam notes for tomorrow's DBMS revision: normalization, indexing, joins, and transactions.</p>
          </div>
        </Card>
        <Card>
          <h2 className="text-xl font-semibold text-white">Recent documents</h2>
          <div className="mt-4 space-y-3">
            {documents.map((item) => (
              <div key={item} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] p-3">
                <span className="min-w-0 truncate text-sm text-slate-300">{item}</span>
                <span className="text-xs text-slate-500">Today</span>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* ── Features ── */}
      <section id="features" className="scroll-mt-24">
        <Badge>Features</Badge>
        <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Everything you need to build your career.</h2>
        <div className="mt-8 grid gap-4 lg:grid-cols-4">
          {features.map((item) => (
            <Card key={item} className="hover:border-violet-300/30 hover:bg-white/[0.08]">
              <ShieldCheck className="mb-4 text-violet-200" />
              <h3 className="font-semibold text-white">{item}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">Premium AI workflows with responsive layouts, exports, and polished dark-mode UX.</p>
            </Card>
          ))}
        </div>
      </section>

      {/* ── Pricing ── */}
      <section id="pricing" className="scroll-mt-24">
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

      {/* ── About ── */}
      <section id="about" className="scroll-mt-24">
        <Badge>About</Badge>
        <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">A career productivity OS for ambitious builders.</h2>
        <p className="mt-4 max-w-3xl leading-7 text-slate-400">CareerCraft AI combines document generation, portfolio publishing, interview practice, and career planning into one luxury AI SaaS experience — built for students, developers, and professionals.</p>

        {/* Founder Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl"
        >
          <div className="grid lg:grid-cols-[340px_1fr]">
            {/* Photo */}
            <div className="relative flex items-start justify-center overflow-hidden bg-gradient-to-br from-cyan-500/20 via-violet-500/20 to-slate-900 pt-8 lg:min-h-[420px]">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="relative z-10 overflow-hidden rounded-[28px] border border-white/10 shadow-2xl" style={{width: '220px', height: '340px'}}>
                <img
                  src="/abuhozaifa.png"
                  alt="AbuHozaifa"
                  style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center'}}
                />
              </div>
              {/* Floating badge */}
              <div className="absolute bottom-40 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-cyan-300/30 bg-black/60 px-4 py-2 text-xs font-semibold text-cyan-200 backdrop-blur">
                ✦ Founder & Developer
              </div>
            </div>

            {/* Details */}
            <div className="flex flex-col justify-center p-8 lg:p-12">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-violet-300/30 bg-violet-300/10 px-4 py-1.5 text-xs font-semibold text-violet-200">
                <Sparkles size={13} /> CareerCraft AI
              </span>
              <h3 className="mt-4 text-5xl font-bold text-white">AbuHozaifa</h3>

              {/* Typing animation */}
              <TypingText />

              <div className="mt-5 space-y-2.5 text-sm">
                <p className="flex items-center gap-2 text-slate-400">🎓 <span className="text-slate-200">BCA Final Year — Jagannath University, Jaipur</span></p>
                <p className="flex items-center gap-2 text-slate-400">📍 <span className="text-slate-200">Jaipur, Rajasthan, India</span></p>
                <p className="flex items-center gap-2 text-slate-400">💻 <span className="text-slate-200">MERN Stack · AI Tools · SaaS Products</span></p>
                <p className="flex items-center gap-2 text-slate-400">📞 <span className="text-slate-200">+91 6207687485</span></p>
              </div>

              <p className="mt-5 max-w-md leading-7 text-slate-400">
                Passionate about building AI-powered tools that help students and developers level up their careers. CareerCraft AI is my vision of what a modern career workspace should look like.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href="https://github.com/Abuhozaifa49" target="_blank" rel="noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-cyan-300/40 hover:bg-cyan-300/10 hover:text-white">
                  🐙 GitHub
                </a>
                <a href="https://www.linkedin.com/in/abu-hozaifa-23016833b" target="_blank" rel="noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-blue-300/40 hover:bg-blue-300/10 hover:text-white">
                  💼 LinkedIn
                </a>
                <a href="tel:+916207687485"
                  className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-green-300/40 hover:bg-green-300/10 hover:text-white">
                  📞 Call Me
                </a>
                <a href="mailto:mrfaizee49@gmail.com"
                  className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-violet-300/40 hover:bg-violet-300/10 hover:text-white">
                  ✉️ mrfaizee49@gmail.com
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            ['9+ AI Tools', 'Built into one platform'],
            ['MERN Stack', 'Full stack architecture'],
            ['BCA Final Year', 'Jagannath University'],
          ].map(([title, desc]) => (
            <Card key={title} className="hover:border-cyan-300/30">
              <Sparkles className="mb-3 text-cyan-200" size={20} />
              <p className="font-semibold text-white">{title}</p>
              <p className="mt-1 text-sm text-slate-400">{desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="grid gap-4 lg:grid-cols-3">
        {testimonials.map(([quote, role]) => (
          <Card key={role}>
            <p className="text-lg font-medium text-white">"{quote}"</p>
            <p className="mt-4 text-sm text-slate-400">— {role}</p>
          </Card>
        ))}
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="scroll-mt-24 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-10">
        <Badge>FAQ</Badge>
        <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Frequently asked questions.</h2>
        <div className="mt-8">
          {faqs.map((q) => (
            <details key={q} className="group border-b border-white/10 py-5">
              <summary className="cursor-pointer text-lg font-semibold text-white transition group-open:text-cyan-100">{q}</summary>
              <p className="mt-3 text-slate-400">Yes. CareerCraft AI gives you editable AI outputs, export-ready documents, and practical coding or career guidance depending on the tool you open.</p>
            </details>
          ))}
        </div>
      </section>


    </div>
  )
}