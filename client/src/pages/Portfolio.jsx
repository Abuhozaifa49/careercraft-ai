import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { Download, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { Input } from '../components/ui/Input'
import { Textarea } from '../components/ui/Textarea'
import { emptyResume } from '../lib/utils'

export function Portfolio() {
  const { username } = useParams()
  const data = emptyResume

  return (
    <main className="page mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="grid min-h-[70vh] gap-8 md:grid-cols-[1.1fr_.9fr] md:items-center">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
          <Badge>/{username}</Badge>
          <h1 className="mt-5 text-5xl font-semibold leading-tight text-white sm:text-6xl">{data.personal.fullName}</h1>
          <p className="mt-4 text-2xl text-cyan-100">{data.personal.role}</p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{data.personal.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="gradient"><Mail size={16} /> Contact me</Button>
            <Button variant="ghost"><Download size={16} /> Download resume</Button>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
        <Card className="p-6">
          <div className="aspect-square rounded-3xl bg-gradient-to-br from-cyan-300 via-blue-500 to-violet-600 p-1">
            <div className="grid h-full place-items-center rounded-[1.35rem] bg-slate-950 text-center">
              <div>
                <p className="text-7xl font-bold text-white">{data.personal.fullName.split(' ').map((v) => v[0]).join('')}</p>
                <p className="mt-3 text-slate-400">Available for internships and freelance work</p>
              </div>
            </div>
          </div>
        </Card>
        </motion.div>
      </section>

      <section className="grid gap-4 py-12 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h2 className="text-2xl font-semibold text-white">Selected projects</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {data.projects.map((project) => (
              <div key={project.name} className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <h3 className="font-semibold text-white">{project.name}</h3>
                <p className="mt-1 text-xs text-cyan-100">{project.stack}</p>
                <p className="mt-3 text-sm leading-6 text-slate-400">{project.description}</p>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="text-2xl font-semibold text-white">Skills</h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {data.skills.map((skill) => <span key={skill} className="rounded-full bg-white/10 px-3 py-1 text-sm text-slate-200">{skill}</span>)}
          </div>
        </Card>
      </section>

      <section className="grid gap-4 pb-12 lg:grid-cols-[.8fr_1.2fr]">
        <Card>
          <h2 className="text-2xl font-semibold text-white">Experience timeline</h2>
          <div className="mt-6 space-y-5">
            {data.experience.map((item) => (
              <div key={item.company} className="border-l border-cyan-300/40 pl-4">
                <p className="font-semibold text-white">{item.role}</p>
                <p className="text-sm text-cyan-100">{item.company} · {item.duration}</p>
                <p className="mt-2 text-sm leading-6 text-slate-400">{item.bullets?.[0]}</p>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="text-2xl font-semibold text-white">Contact</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <Input placeholder="Your name, e.g. mr faizee" />
            <Input placeholder="Email address, e.g. faizee@company.com" />
            <Textarea className="sm:col-span-2" placeholder="Project, internship opportunity, freelance work, or collaboration message" />
          </div>
          <Button className="mt-4" variant="gradient" onClick={() => toast.success('Contact form ready to connect')}><Send size={16} /> Send message</Button>
        </Card>
      </section>

      <section className="grid gap-4 pb-12 md:grid-cols-3">
        {[MapPin, Linkedin, Github].map((Icon, index) => (
          <Card key={index} className="flex items-center gap-3">
            <Icon className="text-cyan-200" />
            <span className="text-sm text-slate-300">{[data.personal.location, data.personal.linkedin, data.personal.github][index]}</span>
          </Card>
        ))}
      </section>
    </main>
  )
}
