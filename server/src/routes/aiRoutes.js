import { Router } from 'express'
import { generateSummary, interviewQuestions, resumeTips, suggestSkills } from '../controllers/aiController.js'

const router = Router()

router.post('/summary', generateSummary)
router.post('/skills', suggestSkills)
router.post('/tips', resumeTips)
router.post('/interview', interviewQuestions)

export default router
