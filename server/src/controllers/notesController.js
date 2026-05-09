import { asyncHandler } from '../middleware/asyncHandler.js'
import { generateText } from '../services/geminiService.js'

export const generateNotes = asyncHandler(async (req, res) => {
  const { topic, mode, subject } = req.body
  const fallback = `# ${topic || 'Study Topic'} Notes\n\n- Definition and core idea\n- Important formulas or principles\n- Key examples from ${subject || 'the subject'}\n- Exam tips and common mistakes\n- Quick revision summary`
  const notes = await generateText(
    `Create ${mode || 'detailed'} study notes for ${topic} in ${subject}. Use headings and bullet points.`,
    fallback,
  )
  res.json({ notes })
})
