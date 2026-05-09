import { asyncHandler } from '../middleware/asyncHandler.js'
import { generateText, parseJSON } from '../services/geminiService.js'

export const generateCareerPlan = asyncHandler(async (req, res) => {
  const { goal, skills, experience } = req.body
  const fallback = {
    headline: `Roadmap for ${goal || 'a high-growth tech role'}`,
    roles: ['Frontend Developer', 'Full Stack Developer', 'Product Engineer'],
    roadmap: ['Strengthen fundamentals', 'Build two portfolio projects', 'Practice interviews weekly', 'Apply with tailored resumes'],
    learning: ['React patterns', 'Node.js APIs', 'MongoDB schema design', 'System design basics'],
    resumeTips: ['Lead with measurable impact', 'Use role-specific keywords', 'Show deployed projects'],
  }
  const text = await generateText(
    `Return valid JSON only with keys headline, roles array, roadmap array, learning array, resumeTips array. Goal: ${goal}. Skills: ${skills}. Experience: ${experience}.`,
    JSON.stringify(fallback),
  )
  res.json(parseJSON(text, fallback))
})
