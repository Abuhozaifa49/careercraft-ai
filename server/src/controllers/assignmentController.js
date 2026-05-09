import { asyncHandler } from '../middleware/asyncHandler.js'
import { generateText, parseJSON } from '../services/geminiService.js'

const fallbackAssignment = (topic, subject, words) => ({
  title: `${topic || 'Modern Technology'} Assignment`,
  subject: subject || 'Computer Science',
  wordCount: words || '800',
  introduction: `This assignment introduces ${topic || 'the selected topic'} with a clear academic context and practical relevance.`,
  explanation: [
    `${topic || 'The topic'} can be understood through its core concepts, real-world use cases, benefits, and limitations.`,
    'A strong assignment should connect theory with examples, show structured reasoning, and end with a practical conclusion.',
  ],
  conclusion: 'In conclusion, the topic is important because it combines conceptual understanding with real-world application.',
  references: ['Google Scholar', 'Official documentation', 'Course notes'],
})

export const generateAssignment = asyncHandler(async (req, res) => {
  const { topic, subject, wordCount } = req.body
  const fallback = fallbackAssignment(topic, subject, wordCount)
  const text = await generateText(
    `Return valid JSON only for an academic assignment with keys title, subject, wordCount, introduction, explanation array, conclusion, references array. Topic: ${topic}. Subject: ${subject}. Words: ${wordCount}.`,
    JSON.stringify(fallback),
  )
  res.json(parseJSON(text, fallback))
})
