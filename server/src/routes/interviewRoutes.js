import { Router } from 'express'
import { generateInterviewPrep } from '../controllers/interviewController.js'

const router = Router()

router.post('/generate', generateInterviewPrep)

export default router
