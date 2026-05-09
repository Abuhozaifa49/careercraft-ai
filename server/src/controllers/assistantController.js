import { asyncHandler } from '../middleware/asyncHandler.js'
import { generateText } from '../services/geminiService.js'

export const askAssistant = asyncHandler(async (req, res) => {
  const { question, subject } = req.body
  const fallback = `Here is a clear ${subject || 'academic'} answer:\n\n${question || 'Your question'} can be solved by identifying the core concept, writing the definition, explaining the steps, and ending with an example.\n\nExample:\n\`\`\`js\nconsole.log("CareerCraft AI")\n\`\`\``
  const answer = await generateText(
    `Answer this academic question with helpful formatting and code fences where useful. Subject: ${subject}. Question: ${question}`,
    fallback,
  )
  res.json({ answer })
})
