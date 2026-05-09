import { asyncHandler } from '../middleware/asyncHandler.js'

const gradients = [
  ['0f172a', '06b6d4', '7c3aed'],
  ['111827', '3b82f6', 'ec4899'],
  ['020617', '22d3ee', 'a855f7'],
  ['0b1120', '14b8a6', '6366f1'],
]

export const generateImages = asyncHandler(async (req, res) => {
  const { prompt, style } = req.body
  const images = gradients.map((colors, index) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="768" viewBox="0 0 1024 768"><defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#${colors[0]}"/><stop offset=".55" stop-color="#${colors[1]}"/><stop offset="1" stop-color="#${colors[2]}"/></linearGradient><filter id="blur"><feGaussianBlur stdDeviation="42"/></filter></defs><rect width="1024" height="768" fill="url(#g)"/><circle cx="${240 + index * 120}" cy="220" r="150" fill="#ffffff" opacity=".13" filter="url(#blur)"/><circle cx="${740 - index * 80}" cy="520" r="210" fill="#ffffff" opacity=".09" filter="url(#blur)"/><text x="64" y="650" fill="#fff" font-family="Arial" font-size="38" font-weight="700">${style || 'AI Concept'}</text><text x="64" y="700" fill="#dbeafe" font-family="Arial" font-size="24">${prompt || 'CareerCraft AI image'}</text></svg>`
    return {
      id: `${Date.now()}-${index}`,
      prompt,
      style,
      url: `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`,
    }
  })
  res.json({ images })
})
