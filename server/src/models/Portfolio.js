import mongoose from 'mongoose'

const portfolioSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    resume: { type: mongoose.Schema.Types.ObjectId, ref: 'Resume' },
    username: { type: String, unique: true, lowercase: true, required: true },
    headline: String,
    about: String,
    skills: [String],
    projects: [{ name: String, description: String, stack: String, link: String }],
    socials: {
      github: String,
      linkedin: String,
      website: String,
      email: String,
    },
    theme: { type: String, default: 'midnight' },
    published: { type: Boolean, default: true },
    views: { type: Number, default: 0 },
  },
  { timestamps: true },
)

export default mongoose.model('Portfolio', portfolioSchema)
