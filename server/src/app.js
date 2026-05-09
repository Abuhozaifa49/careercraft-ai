import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import rateLimit from 'express-rate-limit'
import authRoutes from './routes/authRoutes.js'
import resumeRoutes from './routes/resumeRoutes.js'
import portfolioRoutes from './routes/portfolioRoutes.js'
import aiRoutes from './routes/aiRoutes.js'
import assignmentRoutes from './routes/assignmentRoutes.js'
import pptRoutes from './routes/pptRoutes.js'
import assistantRoutes from './routes/assistantRoutes.js'
import notesRoutes from './routes/notesRoutes.js'
import interviewRoutes from './routes/interviewRoutes.js'
import careerRoutes from './routes/careerRoutes.js'
import imageRoutes from './routes/imageRoutes.js'
import { notFound, errorHandler } from './middleware/errorMiddleware.js'

const app = express()

app.use(helmet())
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }))
app.use(express.json({ limit: '2mb' }))
app.use(express.urlencoded({ extended: true }))
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'))
app.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 250 }))

app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'CareerCraft AI API' }))
app.use('/api/auth', authRoutes)
app.use('/api/resumes', resumeRoutes)
app.use('/api/portfolios', portfolioRoutes)
app.use('/api/ai', aiRoutes)
app.use('/api/assignments', assignmentRoutes)
app.use('/api/ppt', pptRoutes)
app.use('/api/assistant', assistantRoutes)
app.use('/api/notes', notesRoutes)
app.use('/api/interview', interviewRoutes)
app.use('/api/career', careerRoutes)
app.use('/api/images', imageRoutes)

app.use(notFound)
app.use(errorHandler)

export default app
