import { asyncHandler } from '../middleware/asyncHandler.js'
import { generateText, parseJSON } from '../services/geminiService.js'

export const generateInterviewPrep = asyncHandler(async (req, res) => {
  const { role, difficulty, category } = req.body
  const fallback = {
    role: role || 'Frontend Developer',
    questions: [
      { question: 'Tell me about yourself.', answer: 'Focus on your education, projects, skills, and target role.', type: 'HR' },
      { question: 'Explain React state management.', answer: 'Discuss local state, Context API, and when external stores help.', type: 'Technical' },
    ],
  }
  const text = await generateText(
    `Return valid JSON only: { "role": string, "questions": [{ "question": string, "answer": string, "type": string }] }. Role: ${role}. Difficulty: ${difficulty}. Category: ${category}.`,
    JSON.stringify(fallback),
  )
  res.json(parseJSON(text, fallback))
})
