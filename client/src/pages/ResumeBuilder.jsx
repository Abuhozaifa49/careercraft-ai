// import { useEffect, useMemo, useRef, useState } from 'react'
// import html2pdf from 'html2pdf.js'
// import toast from 'react-hot-toast'
// import { Bot, Download, Plus, Save, Trash2, Wand2 } from 'lucide-react'
// import { api } from '../lib/api'
// import { emptyResume } from '../lib/utils'
// import { Button } from '../components/ui/Button'
// import { Card } from '../components/ui/Card'
// import { Input } from '../components/ui/Input'
// import { Textarea } from '../components/ui/Textarea'
// import { Badge } from '../components/ui/Badge'

// export function ResumeBuilder() {
//   const [resume, setResume] = useState(emptyResume)
//   const [resumeId, setResumeId] = useState(null)
//   const [savedResumes, setSavedResumes] = useState([])
//   const [ai, setAi] = useState({ loading: false, tips: [] })
//   const previewRef = useRef(null)

//   useEffect(() => {
//     const loadResumes = async () => {
//       try {
//         const { data } = await api.get('/resumes')
//         setSavedResumes(data)
//         if (data[0]) {
//           setResume(data[0])
//           setResumeId(data[0]._id)
//         }
//       } catch {
//         const local = JSON.parse(localStorage.getItem('careercraft_resumes') || '[]')
//         setSavedResumes(local)
//         if (local[0]) {
//           setResume(local[0])
//           setResumeId(local[0].id)
//         }
//       }
//     }
//     loadResumes()
//   }, [])

//   const saveResume = async () => {
//     try {
//       const { data } = resumeId
//         ? await api.put(`/resumes/${resumeId}`, resume)
//         : await api.post('/resumes', resume)
//       setResume(data)
//       setResumeId(data._id)
//       setSavedResumes((current) => [data, ...current.filter((item) => item._id !== data._id)])
//       toast.success('Resume saved to MongoDB')
//     } catch {
//       const id = resumeId || crypto.randomUUID()
//       const nextResume = { ...resume, id, updatedAt: new Date().toISOString() }
//       const current = JSON.parse(localStorage.getItem('careercraft_resumes') || '[]')
//       const next = [nextResume, ...current.filter((item) => item.id !== id)]
//       localStorage.setItem('careercraft_resumes', JSON.stringify(next))
//       setResume(nextResume)
//       setResumeId(id)
//       setSavedResumes(next)
//       toast.success('Resume saved locally')
//     }
//   }

//   const deleteResume = async (id) => {
//     try {
//       await api.delete(`/resumes/${id}`)
//       setSavedResumes((current) => current.filter((item) => item._id !== id))
//       toast.success('Resume deleted')
//     } catch {
//       const next = savedResumes.filter((item) => item.id !== id)
//       localStorage.setItem('careercraft_resumes', JSON.stringify(next))
//       setSavedResumes(next)
//       toast.success('Local resume deleted')
//     }
//     if (id === resumeId) {
//       setResume(emptyResume)
//       setResumeId(null)
//     }
//   }

//   const updatePersonal = (field, value) => setResume((current) => ({ ...current, personal: { ...current.personal, [field]: value } }))
//   const updateArray = (field, index, value) => setResume((current) => ({ ...current, [field]: current[field].map((item, i) => (i === index ? value : item)) }))
//   const addArray = (field, value = '') => setResume((current) => ({ ...current, [field]: [...current[field], value] }))
//   const removeArray = (field, index) => setResume((current) => ({ ...current, [field]: current[field].filter((_, i) => i !== index) }))

//   const aiPromptData = useMemo(() => ({
//     role: resume.personal.role,
//     skills: resume.skills,
//     experience: resume.experience,
//     projects: resume.projects,
//   }), [resume])

//   const generateAI = async (type) => {
//     setAi({ loading: true, tips: [] })
//     try {
//       const { data } = await api.post(`/ai/${type}`, aiPromptData)
//       if (type === 'summary') updatePersonal('summary', data.summary)
//       if (type === 'skills') setResume((current) => ({ ...current, skills: data.skills || current.skills }))
//       setAi({ loading: false, tips: data.tips || data.questions || [] })
//       toast.success('Gemini suggestion generated')
//     } catch {
//       const fallback = {
//         summary: `Results-driven ${resume.personal.role} with strengths in ${resume.skills.slice(0, 4).join(', ')} and a record of building clean, user-focused digital products.`,
//         skills: [...new Set([...resume.skills, 'Problem Solving', 'API Integration', 'Performance Optimization'])],
//         tips: ['Add metrics to each experience bullet.', 'Mirror important keywords from the job description.', 'Keep the summary under four lines.'],
//         questions: ['Tell me about a project where you improved performance.', 'How do you prioritize accessibility in React apps?'],
//       }
//       if (type === 'summary') updatePersonal('summary', fallback.summary)
//       if (type === 'skills') setResume((current) => ({ ...current, skills: fallback.skills }))
//       setAi({ loading: false, tips: type === 'interview' ? fallback.questions : fallback.tips })
//       toast.success('Demo AI suggestion generated')
//     }
//   }

//   const exportPDF = () => {
//     html2pdf().set({
//       margin: 0.35,
//       filename: `${resume.personal.fullName || 'resume'}-CareerCraft.pdf`,
//       html2canvas: { scale: 2 },
//       jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' },
//     }).from(previewRef.current).save()
//   }

//   return (
//     <div>
//       <div className="mb-6 flex flex-col justify-between gap-4 xl:flex-row xl:items-end">
//         <div>
//           <Badge>AI Resume Builder</Badge>
//           <h1 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Craft, preview, and export your resume.</h1>
//           <p className="mt-2 text-slate-400">Dynamic sections, ATS-friendly preview, Gemini assistance, and PDF export in one screen.</p>
//         </div>
//         <div className="flex flex-wrap gap-2">
//           <Button variant="ghost" onClick={saveResume}><Save size={16} /> Save</Button>
//           <Button variant="gradient" onClick={exportPDF}><Download size={16} /> PDF</Button>
//         </div>
//       </div>

//       <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_440px]">
//         <Card className="space-y-6">
//           {savedResumes.length > 0 ? (
//             <Section title="Saved resumes">
//               <div className="grid gap-2 sm:grid-cols-2">
//                 {savedResumes.map((item) => {
//                   const id = item._id || item.id
//                   return (
//                     <div key={id} className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3">
//                       <button className="min-w-0 text-left" onClick={() => { setResume(item); setResumeId(id) }}>
//                         <p className="truncate text-sm font-semibold text-white">{item.title || item.personal?.fullName || 'Untitled Resume'}</p>
//                         <p className="text-xs text-slate-500">Click to edit</p>
//                       </button>
//                       <Button variant="danger" size="icon" onClick={() => deleteResume(id)}><Trash2 size={15} /></Button>
//                     </div>
//                   )
//                 })}
//               </div>
//             </Section>
//           ) : (
//             <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.06] p-5">
//               <h2 className="text-lg font-semibold text-white">No saved resumes yet</h2>
//               <p className="mt-2 text-sm leading-6 text-slate-400">Start with the realistic demo profile below, add your achievements, then save your first ATS-friendly resume.</p>
//             </div>
//           )}

//           <Section title="Personal information">
//             <div className="grid gap-3 sm:grid-cols-2">
//               {['fullName', 'role', 'email', 'phone', 'location', 'website', 'linkedin', 'github'].map((field) => (
//                 <Input key={field} value={resume.personal[field] || ''} onChange={(e) => updatePersonal(field, e.target.value)} placeholder={personalPlaceholders[field]} />
//               ))}
//             </div>
//             <Textarea value={resume.personal.summary} onChange={(e) => updatePersonal('summary', e.target.value)} placeholder="Describe your professional experience, strengths, and measurable impact" />
//             <div className="flex flex-wrap gap-2">
//               <Button variant="ghost" onClick={() => generateAI('summary')}><Wand2 size={16} /> AI summary</Button>
//               <Button variant="ghost" onClick={() => generateAI('tips')}><Bot size={16} /> Improvement tips</Button>
//               <Button variant="ghost" onClick={() => generateAI('interview')}><Bot size={16} /> Interview questions</Button>
//             </div>
//           </Section>

//           <Section title="Skills">
//             <div className="flex flex-wrap gap-2">
//               {resume.skills.map((skill, index) => (
//                 <div key={`${skill}-${index}`} className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1">
//                   <input className="w-32 bg-transparent px-2 text-sm outline-none" value={skill} onChange={(e) => updateArray('skills', index, e.target.value)} />
//                   <button onClick={() => removeArray('skills', index)}><Trash2 size={14} /></button>
//                 </div>
//               ))}
//             </div>
//             <div className="flex gap-2">
//               <Button variant="ghost" onClick={() => addArray('skills', 'TypeScript')}><Plus size={16} /> Add skill</Button>
//               <Button variant="ghost" onClick={() => generateAI('skills')}><Wand2 size={16} /> AI skills</Button>
//             </div>
//           </Section>

//           <ComplexList title="Experience" field="experience" resume={resume} setResume={setResume} keys={['company', 'role', 'duration']} textKey="bullets" />
//           <ComplexList title="Projects" field="projects" resume={resume} setResume={setResume} keys={['name', 'stack', 'link']} textKey="description" />
//           <SimpleList title="Education" field="education" resume={resume} setResume={setResume} keys={['school', 'degree', 'year', 'score']} />
//           <FlatList title="Certifications" field="certifications" resume={resume} setResume={setResume} />
//           <FlatList title="Languages" field="languages" resume={resume} setResume={setResume} />
//           <FlatList title="Achievements" field="achievements" resume={resume} setResume={setResume} />

//           {ai.loading ? <div className="skeleton h-20 rounded-xl" /> : ai.tips.length > 0 && (
//             <div className="rounded-xl border border-cyan-300/20 bg-cyan-300/10 p-4">
//               <p className="font-semibold text-cyan-100">AI output</p>
//               <ul className="mt-2 list-inside list-disc text-sm text-slate-300">
//                 {ai.tips.map((tip) => <li key={tip}>{tip}</li>)}
//               </ul>
//             </div>
//           )}
//         </Card>

//         <ResumePreview refEl={previewRef} resume={resume} />
//       </div>
//     </div>
//   )
// }

// function Section({ title, children }) {
//   return <section className="space-y-3"><h2 className="text-lg font-semibold text-white">{title}</h2>{children}</section>
// }

// const personalPlaceholders = {
//   fullName: 'Enter your full name',
//   role: 'Target role, e.g. MERN Stack Developer',
//   email: 'you@example.com',
//   phone: '+91 98765 43210',
//   location: 'City, Country',
//   website: 'https://yourportfolio.dev',
//   linkedin: 'linkedin.com/in/yourname',
//   github: 'github.com/yourname',
// }

// const fieldPlaceholders = {
//   company: 'Company or organization',
//   role: 'Internship or job title',
//   duration: 'Jan 2026 - Apr 2026',
//   name: 'Project name',
//   stack: 'React, Node.js, MongoDB',
//   link: 'https://project-link.com',
//   school: 'College or university',
//   degree: 'Degree or certification',
//   year: '2026',
//   score: 'CGPA or percentage',
// }

// function FlatList({ title, field, resume, setResume }) {
//   return (
//     <Section title={title}>
//       {resume[field].map((item, index) => (
//         <div key={index} className="flex gap-2">
//           <Input value={item} onChange={(e) => setResume((current) => ({ ...current, [field]: current[field].map((value, i) => (i === index ? e.target.value : value)) }))} />
//           <Button variant="ghost" size="icon" onClick={() => setResume((current) => ({ ...current, [field]: current[field].filter((_, i) => i !== index) }))}><Trash2 size={16} /></Button>
//         </div>
//       ))}
//       <Button variant="ghost" onClick={() => setResume((current) => ({ ...current, [field]: [...current[field], ''] }))}><Plus size={16} /> Add</Button>
//     </Section>
//   )
// }

// function SimpleList({ title, field, resume, setResume, keys }) {
//   return (
//     <Section title={title}>
//       {resume[field].map((item, index) => (
//         <div key={index} className="grid gap-2 rounded-xl border border-white/10 p-3 sm:grid-cols-2">
//           {keys.map((key) => <Input key={key} value={item[key] || ''} placeholder={fieldPlaceholders[key] || key} onChange={(e) => setResume((current) => ({ ...current, [field]: current[field].map((entry, i) => (i === index ? { ...entry, [key]: e.target.value } : entry)) }))} />)}
//         </div>
//       ))}
//       <Button variant="ghost" onClick={() => setResume((current) => ({ ...current, [field]: [...current[field], {}] }))}><Plus size={16} /> Add</Button>
//     </Section>
//   )
// }

// function ComplexList({ title, field, resume, setResume, keys, textKey }) {
//   return (
//     <Section title={title}>
//       {resume[field].map((item, index) => (
//         <div key={index} className="space-y-2 rounded-xl border border-white/10 p-3">
//           <div className="grid gap-2 sm:grid-cols-3">
//             {keys.map((key) => <Input key={key} value={item[key] || ''} placeholder={fieldPlaceholders[key] || key} onChange={(e) => setResume((current) => ({ ...current, [field]: current[field].map((entry, i) => (i === index ? { ...entry, [key]: e.target.value } : entry)) }))} />)}
//           </div>
//           <Textarea value={Array.isArray(item[textKey]) ? item[textKey].join('\n') : item[textKey] || ''} placeholder={textKey === 'bullets' ? 'Write your project achievements or experience bullets, one per line' : 'Describe the project problem, solution, impact, and tech decisions'} onChange={(e) => setResume((current) => ({ ...current, [field]: current[field].map((entry, i) => (i === index ? { ...entry, [textKey]: textKey === 'bullets' ? e.target.value.split('\n') : e.target.value } : entry)) }))} />
//         </div>
//       ))}
//       <Button variant="ghost" onClick={() => setResume((current) => ({ ...current, [field]: [...current[field], {}] }))}><Plus size={16} /> Add</Button>
//     </Section>
//   )
// }

// export function ResumePreview({ refEl, resume }) {
//   return (
//     <Card className="xl:sticky xl:top-20 xl:h-fit">
//       <div ref={refEl} className="resume-paper mx-auto min-h-[720px] w-full max-w-[794px] rounded-xl p-8 shadow-2xl">
//         <div className="border-b border-slate-200 pb-5">
//           <h2 className="text-3xl font-bold text-slate-950">{resume.personal.fullName}</h2>
//           <p className="mt-1 font-semibold text-blue-700">{resume.personal.role}</p>
//           <p className="mt-2 text-xs text-slate-600">{[resume.personal.email, resume.personal.phone, resume.personal.location, resume.personal.website].filter(Boolean).join(' | ')}</p>
//         </div>
//         <ResumeBlock title="Summary"><p>{resume.personal.summary}</p></ResumeBlock>
//         <ResumeBlock title="Skills"><p>{resume.skills.filter(Boolean).join(' • ')}</p></ResumeBlock>
//         <ResumeBlock title="Experience">{resume.experience.map((job, i) => <div key={i} className="mb-3"><p className="font-bold">{job.role} - {job.company}</p><p className="text-xs text-slate-500">{job.duration}</p><ul className="list-disc pl-5">{(job.bullets || []).map((b) => <li key={b}>{b}</li>)}</ul></div>)}</ResumeBlock>
//         <ResumeBlock title="Projects">{resume.projects.map((project, i) => <div key={i} className="mb-3"><p className="font-bold">{project.name} <span className="font-normal text-slate-500">({project.stack})</span></p><p>{project.description}</p></div>)}</ResumeBlock>
//         <ResumeBlock title="Education">{resume.education.map((edu, i) => <p key={i}><strong>{edu.degree}</strong>, {edu.school} - {edu.year} {edu.score}</p>)}</ResumeBlock>
//         <ResumeBlock title="Certifications"><p>{resume.certifications.join(' • ')}</p></ResumeBlock>
//       </div>
//     </Card>
//   )
// }

// function ResumeBlock({ title, children }) {
//   return <section className="mt-5 text-sm leading-6"><h3 className="mb-2 border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-normal text-slate-900">{title}</h3>{children}</section>
// }

// export function ResumePreviewPage() {
//   const previewRef = useRef(null)

//   const exportPDF = () => {
//     html2pdf().set({
//       margin: 0.35,
//       filename: `${emptyResume.personal.fullName}-CareerCraft.pdf`,
//       html2canvas: { scale: 2 },
//       jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' },
//     }).from(previewRef.current).save()
//   }

//   return (
//     <div>
//       <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
//         <div>
//           <Badge>Resume Preview</Badge>
//           <h1 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">ATS-friendly resume preview.</h1>
//           <p className="mt-2 text-slate-400">A clean print-ready layout that exports correctly as a professional PDF.</p>
//         </div>
//         <Button variant="gradient" onClick={exportPDF}><Download size={16} /> Download PDF</Button>
//       </div>
//       <ResumePreview refEl={previewRef} resume={emptyResume} />
//     </div>
//   )
// }



// 2


import { useEffect, useMemo, useRef, useState } from 'react'
import html2pdf from 'html2pdf.js'
import toast from 'react-hot-toast'
import { Bot, Download, Plus, Save, Trash2, Wand2 } from 'lucide-react'
import { api } from '../lib/api'
import { emptyResume } from '../lib/utils'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { Textarea } from '../components/ui/Textarea'
import { Badge } from '../components/ui/Badge'

export function ResumeBuilder() {
  const [resume, setResume] = useState(emptyResume)
  const [resumeId, setResumeId] = useState(null)
  const [savedResumes, setSavedResumes] = useState([])
  const [ai, setAi] = useState({ loading: false, tips: [] })
  const previewRef = useRef(null)

  useEffect(() => {
    const loadResumes = async () => {
      try {
        const { data } = await api.get('/resumes')
        setSavedResumes(data)
        if (data[0]) {
          setResume(data[0])
          setResumeId(data[0]._id)
        }
      } catch {
        const local = JSON.parse(localStorage.getItem('careercraft_resumes') || '[]')
        setSavedResumes(local)
        if (local[0]) {
          setResume(local[0])
          setResumeId(local[0].id)
        }
      }
    }
    loadResumes()
  }, [])

  // ✅ FIXED: Save karne ke baad toast aur state update
  const saveResume = async () => {
    try {
      const { data } = resumeId
        ? await api.put(`/resumes/${resumeId}`, resume)
        : await api.post('/resumes', resume)
      setResume(data)
      setResumeId(data._id)
      setSavedResumes((current) => [data, ...current.filter((item) => item._id !== data._id)])
      toast.success('Resume saved to MongoDB ✅')
    } catch (err) {
      console.error('Save error:', err)
      const id = resumeId || crypto.randomUUID()
      const nextResume = { ...resume, id, updatedAt: new Date().toISOString() }
      const current = JSON.parse(localStorage.getItem('careercraft_resumes') || '[]')
      const next = [nextResume, ...current.filter((item) => item.id !== id)]
      localStorage.setItem('careercraft_resumes', JSON.stringify(next))
      setResume(nextResume)
      setResumeId(id)
      setSavedResumes(next)
      toast.success('Resume saved locally 💾')
    }
  }

  const deleteResume = async (id) => {
    try {
      await api.delete(`/resumes/${id}`)
      setSavedResumes((current) => current.filter((item) => item._id !== id))
      toast.success('Resume deleted')
    } catch {
      const next = savedResumes.filter((item) => item.id !== id)
      localStorage.setItem('careercraft_resumes', JSON.stringify(next))
      setSavedResumes(next)
      toast.success('Local resume deleted')
    }
    if (id === resumeId) {
      setResume(emptyResume)
      setResumeId(null)
    }
  }

  const updatePersonal = (field, value) => setResume((current) => ({ ...current, personal: { ...current.personal, [field]: value } }))
  const updateArray = (field, index, value) => setResume((current) => ({ ...current, [field]: current[field].map((item, i) => (i === index ? value : item)) }))
  const addArray = (field, value = '') => setResume((current) => ({ ...current, [field]: [...current[field], value] }))
  const removeArray = (field, index) => setResume((current) => ({ ...current, [field]: current[field].filter((_, i) => i !== index) }))

  const aiPromptData = useMemo(() => ({
    role: resume.personal.role,
    skills: resume.skills,
    experience: resume.experience,
    projects: resume.projects,
  }), [resume])

  const generateAI = async (type) => {
    setAi({ loading: true, tips: [] })
    try {
      const { data } = await api.post(`/ai/${type}`, aiPromptData)
      if (type === 'summary') updatePersonal('summary', data.summary)
      if (type === 'skills') setResume((current) => ({ ...current, skills: data.skills || current.skills }))
      setAi({ loading: false, tips: data.tips || data.questions || [] })
      toast.success('Gemini suggestion generated')
    } catch {
      const fallback = {
        summary: `Results-driven ${resume.personal.role} with strengths in ${resume.skills.slice(0, 4).join(', ')} and a record of building clean, user-focused digital products.`,
        skills: [...new Set([...resume.skills, 'Problem Solving', 'API Integration', 'Performance Optimization'])],
        tips: ['Add metrics to each experience bullet.', 'Mirror important keywords from the job description.', 'Keep the summary under four lines.'],
        questions: ['Tell me about a project where you improved performance.', 'How do you prioritize accessibility in React apps?'],
      }
      if (type === 'summary') updatePersonal('summary', fallback.summary)
      if (type === 'skills') setResume((current) => ({ ...current, skills: fallback.skills }))
      setAi({ loading: false, tips: type === 'interview' ? fallback.questions : fallback.tips })
      toast.success('Demo AI suggestion generated')
    }
  }

  // ✅ FIXED: oklch color error fix
  const exportPDF = () => {
    const element = previewRef.current

    // oklch ko override karne ke liye temporary style inject karo
    const style = document.createElement('style')
    style.innerHTML = `
      * {
        color: revert-layer !important;
        background-color: revert-layer !important;
        border-color: revert-layer !important;
      }
      .resume-paper {
        background: #ffffff !important;
        color: #000000 !important;
      }
      .resume-paper * {
        color: inherit !important;
      }
      .resume-paper h2 { color: #0f172a !important; }
      .resume-paper h3 { color: #0f172a !important; }
      .resume-paper p  { color: #334155 !important; }
      .resume-paper li { color: #334155 !important; }
      .resume-paper .text-blue-700 { color: #1d4ed8 !important; }
      .resume-paper .text-slate-500 { color: #64748b !important; }
      .resume-paper .text-slate-600 { color: #475569 !important; }
      .resume-paper .text-slate-900 { color: #0f172a !important; }
      .resume-paper .border-slate-200 { border-color: #e2e8f0 !important; }
    `
    document.head.appendChild(style)

    html2pdf().set({
      margin: 0.35,
      filename: `${resume.personal.fullName || 'resume'}-CareerCraft.pdf`,
      html2canvas: {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false,
      },
      jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' },
    }).from(element).save().then(() => {
      document.head.removeChild(style) // cleanup
      toast.success('PDF downloaded! 📄')
    }).catch(() => {
      document.head.removeChild(style)
      toast.error('PDF export failed')
    })
  }

  return (
    <div>
      <div className="mb-6 flex flex-col justify-between gap-4 xl:flex-row xl:items-end">
        <div>
          <Badge>AI Resume Builder</Badge>
          <h1 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Craft, preview, and export your resume.</h1>
          <p className="mt-2 text-slate-400">Dynamic sections, ATS-friendly preview, Gemini assistance, and PDF export in one screen.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="ghost" onClick={saveResume}><Save size={16} /> Save</Button>
          <Button variant="gradient" onClick={exportPDF}><Download size={16} /> PDF</Button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_440px]">
        <Card className="space-y-6">
          {savedResumes.length > 0 ? (
            <Section title="Saved resumes">
              <div className="grid gap-2 sm:grid-cols-2">
                {savedResumes.map((item) => {
                  const id = item._id || item.id
                  return (
                    <div key={id} className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3">
                      <button className="min-w-0 text-left" onClick={() => { setResume(item); setResumeId(id) }}>
                        <p className="truncate text-sm font-semibold text-white">{item.title || item.personal?.fullName || 'Untitled Resume'}</p>
                        <p className="text-xs text-slate-500">Click to edit</p>
                      </button>
                      <Button variant="danger" size="icon" onClick={() => deleteResume(id)}><Trash2 size={15} /></Button>
                    </div>
                  )
                })}
              </div>
            </Section>
          ) : (
            <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.06] p-5">
              <h2 className="text-lg font-semibold text-white">No saved resumes yet</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">Start with the realistic demo profile below, add your achievements, then save your first ATS-friendly resume.</p>
            </div>
          )}

          <Section title="Personal information">
            <div className="grid gap-3 sm:grid-cols-2">
              {['fullName', 'role', 'email', 'phone', 'location', 'website', 'linkedin', 'github'].map((field) => (
                <Input key={field} value={resume.personal[field] || ''} onChange={(e) => updatePersonal(field, e.target.value)} placeholder={personalPlaceholders[field]} />
              ))}
            </div>
            <Textarea value={resume.personal.summary} onChange={(e) => updatePersonal('summary', e.target.value)} placeholder="Describe your professional experience, strengths, and measurable impact" />
            <div className="flex flex-wrap gap-2">
              <Button variant="ghost" onClick={() => generateAI('summary')}><Wand2 size={16} /> AI summary</Button>
              <Button variant="ghost" onClick={() => generateAI('tips')}><Bot size={16} /> Improvement tips</Button>
              <Button variant="ghost" onClick={() => generateAI('interview')}><Bot size={16} /> Interview questions</Button>
            </div>
          </Section>

          <Section title="Skills">
            <div className="flex flex-wrap gap-2">
              {resume.skills.map((skill, index) => (
                <div key={`${skill}-${index}`} className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1">
                  <input className="w-32 bg-transparent px-2 text-sm outline-none" value={skill} onChange={(e) => updateArray('skills', index, e.target.value)} />
                  <button onClick={() => removeArray('skills', index)}><Trash2 size={14} /></button>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" onClick={() => addArray('skills', 'TypeScript')}><Plus size={16} /> Add skill</Button>
              <Button variant="ghost" onClick={() => generateAI('skills')}><Wand2 size={16} /> AI skills</Button>
            </div>
          </Section>

          <ComplexList title="Experience" field="experience" resume={resume} setResume={setResume} keys={['company', 'role', 'duration']} textKey="bullets" />
          <ComplexList title="Projects" field="projects" resume={resume} setResume={setResume} keys={['name', 'stack', 'link']} textKey="description" />
          <SimpleList title="Education" field="education" resume={resume} setResume={setResume} keys={['school', 'degree', 'year', 'score']} />
          <FlatList title="Certifications" field="certifications" resume={resume} setResume={setResume} />
          <FlatList title="Languages" field="languages" resume={resume} setResume={setResume} />
          <FlatList title="Achievements" field="achievements" resume={resume} setResume={setResume} />

          {ai.loading ? <div className="skeleton h-20 rounded-xl" /> : ai.tips.length > 0 && (
            <div className="rounded-xl border border-cyan-300/20 bg-cyan-300/10 p-4">
              <p className="font-semibold text-cyan-100">AI output</p>
              <ul className="mt-2 list-inside list-disc text-sm text-slate-300">
                {ai.tips.map((tip) => <li key={tip}>{tip}</li>)}
              </ul>
            </div>
          )}
        </Card>

        <ResumePreview refEl={previewRef} resume={resume} />
      </div>
    </div>
  )
}

function Section({ title, children }) {
  return <section className="space-y-3"><h2 className="text-lg font-semibold text-white">{title}</h2>{children}</section>
}

const personalPlaceholders = {
  fullName: 'Enter your full name',
  role: 'Target role, e.g. MERN Stack Developer',
  email: 'you@example.com',
  phone: '+91 98765 43210',
  location: 'City, Country',
  website: 'https://yourportfolio.dev',
  linkedin: 'linkedin.com/in/yourname',
  github: 'github.com/yourname',
}

const fieldPlaceholders = {
  company: 'Company or organization',
  role: 'Internship or job title',
  duration: 'Jan 2026 - Apr 2026',
  name: 'Project name',
  stack: 'React, Node.js, MongoDB',
  link: 'https://project-link.com',
  school: 'College or university',
  degree: 'Degree or certification',
  year: '2026',
  score: 'CGPA or percentage',
}

function FlatList({ title, field, resume, setResume }) {
  return (
    <Section title={title}>
      {resume[field].map((item, index) => (
        <div key={index} className="flex gap-2">
          <Input value={item} onChange={(e) => setResume((current) => ({ ...current, [field]: current[field].map((value, i) => (i === index ? e.target.value : value)) }))} />
          <Button variant="ghost" size="icon" onClick={() => setResume((current) => ({ ...current, [field]: current[field].filter((_, i) => i !== index) }))}><Trash2 size={16} /></Button>
        </div>
      ))}
      <Button variant="ghost" onClick={() => setResume((current) => ({ ...current, [field]: [...current[field], ''] }))}><Plus size={16} /> Add</Button>
    </Section>
  )
}

function SimpleList({ title, field, resume, setResume, keys }) {
  return (
    <Section title={title}>
      {resume[field].map((item, index) => (
        <div key={index} className="grid gap-2 rounded-xl border border-white/10 p-3 sm:grid-cols-2">
          {keys.map((key) => <Input key={key} value={item[key] || ''} placeholder={fieldPlaceholders[key] || key} onChange={(e) => setResume((current) => ({ ...current, [field]: current[field].map((entry, i) => (i === index ? { ...entry, [key]: e.target.value } : entry)) }))} />)}
        </div>
      ))}
      <Button variant="ghost" onClick={() => setResume((current) => ({ ...current, [field]: [...current[field], {}] }))}><Plus size={16} /> Add</Button>
    </Section>
  )
}

function ComplexList({ title, field, resume, setResume, keys, textKey }) {
  return (
    <Section title={title}>
      {resume[field].map((item, index) => (
        <div key={index} className="space-y-2 rounded-xl border border-white/10 p-3">
          <div className="grid gap-2 sm:grid-cols-3">
            {keys.map((key) => <Input key={key} value={item[key] || ''} placeholder={fieldPlaceholders[key] || key} onChange={(e) => setResume((current) => ({ ...current, [field]: current[field].map((entry, i) => (i === index ? { ...entry, [key]: e.target.value } : entry)) }))} />)}
          </div>
          <Textarea value={Array.isArray(item[textKey]) ? item[textKey].join('\n') : item[textKey] || ''} placeholder={textKey === 'bullets' ? 'Write your project achievements or experience bullets, one per line' : 'Describe the project problem, solution, impact, and tech decisions'} onChange={(e) => setResume((current) => ({ ...current, [field]: current[field].map((entry, i) => (i === index ? { ...entry, [textKey]: textKey === 'bullets' ? e.target.value.split('\n') : e.target.value } : entry)) }))} />
        </div>
      ))}
      <Button variant="ghost" onClick={() => setResume((current) => ({ ...current, [field]: [...current[field], {}] }))}><Plus size={16} /> Add</Button>
    </Section>
  )
}

export function ResumePreview({ refEl, resume }) {
  return (
    <Card className="xl:sticky xl:top-20 xl:h-fit">
      <div ref={refEl} className="resume-paper mx-auto min-h-[720px] w-full max-w-[794px] rounded-xl p-8 shadow-2xl">
        <div className="border-b border-slate-200 pb-5">
          <h2 className="text-3xl font-bold text-slate-950">{resume.personal.fullName}</h2>
          <p className="mt-1 font-semibold text-blue-700">{resume.personal.role}</p>
          <p className="mt-2 text-xs text-slate-600">{[resume.personal.email, resume.personal.phone, resume.personal.location, resume.personal.website].filter(Boolean).join(' | ')}</p>
        </div>
        <ResumeBlock title="Summary"><p>{resume.personal.summary}</p></ResumeBlock>
        <ResumeBlock title="Skills"><p>{resume.skills.filter(Boolean).join(' • ')}</p></ResumeBlock>
        <ResumeBlock title="Experience">{resume.experience.map((job, i) => <div key={i} className="mb-3"><p className="font-bold">{job.role} - {job.company}</p><p className="text-xs text-slate-500">{job.duration}</p><ul className="list-disc pl-5">{(job.bullets || []).map((b) => <li key={b}>{b}</li>)}</ul></div>)}</ResumeBlock>
        <ResumeBlock title="Projects">{resume.projects.map((project, i) => <div key={i} className="mb-3"><p className="font-bold">{project.name} <span className="font-normal text-slate-500">({project.stack})</span></p><p>{project.description}</p></div>)}</ResumeBlock>
        <ResumeBlock title="Education">{resume.education.map((edu, i) => <p key={i}><strong>{edu.degree}</strong>, {edu.school} - {edu.year} {edu.score}</p>)}</ResumeBlock>
        <ResumeBlock title="Certifications"><p>{resume.certifications.join(' • ')}</p></ResumeBlock>
      </div>
    </Card>
  )
}

function ResumeBlock({ title, children }) {
  return <section className="mt-5 text-sm leading-6"><h3 className="mb-2 border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-normal text-slate-900">{title}</h3>{children}</section>
}

export function ResumePreviewPage() {
  const previewRef = useRef(null)

  const exportPDF = () => {
    const element = previewRef.current
    const style = document.createElement('style')
    style.innerHTML = `
      .resume-paper { background: #ffffff !important; color: #000000 !important; }
      .resume-paper h2 { color: #0f172a !important; }
      .resume-paper h3 { color: #0f172a !important; }
      .resume-paper p  { color: #334155 !important; }
      .resume-paper li { color: #334155 !important; }
      .resume-paper .text-blue-700 { color: #1d4ed8 !important; }
      .resume-paper .text-slate-500 { color: #64748b !important; }
      .resume-paper .border-slate-200 { border-color: #e2e8f0 !important; }
    `
    document.head.appendChild(style)
    html2pdf().set({
      margin: 0.35,
      filename: `${emptyResume.personal.fullName}-CareerCraft.pdf`,
      html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff' },
      jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' },
    }).from(element).save().then(() => {
      document.head.removeChild(style)
    })
  }

  return (
    <div>
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <Badge>Resume Preview</Badge>
          <h1 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">ATS-friendly resume preview.</h1>
          <p className="mt-2 text-slate-400">A clean print-ready layout that exports correctly as a professional PDF.</p>
        </div>
        <Button variant="gradient" onClick={exportPDF}><Download size={16} /> Download PDF</Button>
      </div>
      <ResumePreview refEl={previewRef} resume={emptyResume} />
    </div>
  )
}