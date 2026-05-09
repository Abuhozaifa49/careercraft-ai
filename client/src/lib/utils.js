import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export const cn = (...inputs) => twMerge(clsx(inputs))

export const emptyResume = {
  title: 'Software Engineer Resume',
  template: 'executive',
  personal: {
    fullName: 'mr faizee',
    role: 'Frontend Developer',
    email: 'mrfaizee49@gmail.com',
    phone: '+91 6207687485',
    location: 'jaipur, India',
    website: 'https://abuhozaifa49.dev',
    linkedin: 'linkedin.com/in/abuhozaifa49',
    github: 'github.com/abuhozaifa49',
    summary:
      'Frontend developer crafting accessible, high-performance products with React, design systems, and measurable user impact.',
  },
  skills: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS', 'REST APIs', 'UI Systems'],
  education: [{ school: 'National Institute of Technology', degree: 'B.Tech Computer Science', year: '2026', score: '8.7 CGPA' }],
  experience: [
    {
      company: 'NovaLabs',
      role: 'Frontend Intern',
      duration: 'Jan 2026 - Apr 2026',
      bullets: ['Built reusable React components adopted across 4 product flows.', 'Improved Lighthouse performance score from 72 to 94.'],
    },
  ],
  projects: [
    {
      name: 'CareerCraft AI',
      stack: 'MERN, Gemini API',
      description: 'AI resume and portfolio builder with PDF export and ATS-friendly templates.',
      link: 'https://careercraft.ai',
    },
  ],
  certifications: ['Google UX Design Foundations', 'MongoDB Node.js Developer Path'],
  languages: ['English', 'Hindi'],
  achievements: ['Top 5 finalist at campus product hackathon'],
}
