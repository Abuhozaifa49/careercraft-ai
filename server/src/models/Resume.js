import mongoose from 'mongoose'

const resumeSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, default: 'Untitled Resume' },
    template: { type: String, default: 'executive' },
    personal: {
      fullName: String,
      role: String,
      email: String,
      phone: String,
      location: String,
      website: String,
      linkedin: String,
      github: String,
      summary: String,
    },
    skills: [String],
    education: [{ school: String, degree: String, year: String, score: String }],
    experience: [{ company: String, role: String, duration: String, bullets: [String] }],
    projects: [{ name: String, stack: String, description: String, link: String }],
    certifications: [String],
    languages: [String],
    achievements: [String],
    analytics: {
      atsScore: { type: Number, default: 72 },
      exports: { type: Number, default: 0 },
    },
  },
  { timestamps: true },
)

export default mongoose.model('Resume', resumeSchema)
