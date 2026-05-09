import pptxgen from 'pptxgenjs'
import { asyncHandler } from '../middleware/asyncHandler.js'
import { generateText, parseJSON } from '../services/geminiService.js'

const fallbackDeck = (topic) => ({
  title: topic || 'AI Presentation',
  theme: 'midnight',
  slides: [
    { title: 'Introduction', bullets: [`Overview of ${topic || 'the topic'}`, 'Why it matters', 'Learning objectives'] },
    { title: 'Key Concepts', bullets: ['Definition', 'Core components', 'Real-world examples'] },
    { title: 'Summary', bullets: ['Main takeaways', 'Applications', 'Next steps'] },
  ],
})

export const generatePptOutline = asyncHandler(async (req, res) => {
  const { topic, slideCount, theme } = req.body
  const fallback = fallbackDeck(topic)
  const text = await generateText(
    `Return valid JSON only with title, theme, slides array. Each slide has title and bullets array. Topic: ${topic}. Slide count: ${slideCount}. Theme: ${theme}.`,
    JSON.stringify(fallback),
  )
  res.json(parseJSON(text, fallback))
})

export const downloadPpt = asyncHandler(async (req, res) => {
  const deck = req.body?.slides?.length ? req.body : fallbackDeck(req.body?.topic)
  const pptx = new pptxgen()
  pptx.layout = 'LAYOUT_WIDE'
  pptx.author = 'CareerCraft AI'
  pptx.subject = deck.title
  pptx.title = deck.title

  deck.slides.forEach((item, index) => {
    const slide = pptx.addSlide()
    slide.background = { color: index === 0 ? '080B16' : '111827' }
    slide.addText(item.title, { x: 0.6, y: 0.45, w: 12, h: 0.6, fontSize: 30, bold: true, color: 'FFFFFF' })
    slide.addText((item.bullets || []).join('\n'), { x: 0.8, y: 1.5, w: 11, h: 4.8, fontSize: 18, color: 'DDE6FF', breakLine: false, fit: 'shrink' })
    slide.addShape(pptx.ShapeType.rect, { x: 0, y: 6.85, w: 13.33, h: 0.15, color: '3B82F6', fill: { color: '3B82F6' } })
  })

  const buffer = await pptx.write({ outputType: 'nodebuffer' })
  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.presentationml.presentation')
  res.setHeader('Content-Disposition', `attachment; filename="${deck.title.replace(/[^a-z0-9]/gi, '-')}.pptx"`)
  res.send(buffer)
})
