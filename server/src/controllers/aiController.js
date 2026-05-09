import { asyncHandler } from '../middleware/asyncHandler.js'
import { generateText, parseLines } from '../services/geminiService.js'

export const generateSummary = asyncHandler(async (req, res) => {
  const fallback = `Impact-focused ${req.body.role || 'professional'} skilled in ${(req.body.skills || []).slice(0, 4).join(', ')} with strong product execution and communication.`
  const text = await generateText(`Write a 3-line professional resume summary for this candidate. Return only the summary.\n${JSON.stringify(req.body)}`, fallback)
  res.json({
    summary: text,
  })
})

export const suggestSkills = asyncHandler(async (req, res) => {
  const fallback = ['React', 'Node.js', 'MongoDB', 'REST APIs', 'Tailwind CSS', 'Performance Optimization', 'Testing', 'Problem Solving']
  const text = await generateText(`Suggest 10 ATS-friendly skills for this resume. Return one skill per line.\n${JSON.stringify(req.body)}`, fallback.join('\n'))
  res.json({
    skills: parseLines(text, fallback).slice(0, 10),
  })
})

export const resumeTips = asyncHandler(async (req, res) => {
  const fallback = ['Add measurable impact to every experience bullet.', 'Use keywords from the target job description.', 'Keep the summary concise and role-specific.']
  const text = await generateText(`Give 5 concise resume improvement tips for this candidate. Return one tip per line.\n${JSON.stringify(req.body)}`, fallback.join('\n'))
  res.json({
    tips: parseLines(text, fallback).slice(0, 6),
  })
})

export const interviewQuestions = asyncHandler(async (req, res) => {
  const fallback = ['Tell me about your most technically challenging project.', 'How do you debug performance issues in React?', 'Describe a time you improved a user experience.']
  const text = await generateText(`Create 6 interview questions for this candidate. Return one question per line.\n${JSON.stringify(req.body)}`, fallback.join('\n'))
  res.json({
    questions: parseLines(text, fallback).slice(0, 8),
  })
})
