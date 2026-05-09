import { GoogleGenerativeAI } from '@google/generative-ai'

const modelName = 'gemini-1.5-flash'

export async function generateText(prompt, fallback) {
  if (!process.env.GEMINI_API_KEY) return fallback

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
  const model = genAI.getGenerativeModel({ model: modelName })
  const result = await model.generateContent(prompt)
  return result.response.text().trim()
}

export function parseLines(text, fallback = []) {
  const lines = text
    ?.split('\n')
    .map((line) => line.replace(/^[-*\d.\s]+/, '').trim())
    .filter(Boolean)

  return lines?.length ? lines : fallback
}

export function parseJSON(text, fallback) {
  try {
    const clean = text.replace(/```json|```/g, '').trim()
    return JSON.parse(clean)
  } catch {
    return fallback
  }
}
