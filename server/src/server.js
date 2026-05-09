import { createRequire } from 'module'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import dotenv from 'dotenv'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// .env is in server/ folder, we are in server/src/
dotenv.config({ path: join(__dirname, '../.env') })

import app from './app.js'
import { connectDB } from './config/db.js'

const PORT = process.env.PORT || 5000

console.log('MONGO_URI:', process.env.MONGO_URI) // debug line

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`CareerCraft AI API running on port ${PORT}`)
  })
}).catch((err) => {
  console.error('Startup failed:', err.message)
})