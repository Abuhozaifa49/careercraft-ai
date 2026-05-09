import { Router } from 'express'
import { generateCareerPlan } from '../controllers/careerController.js'

const router = Router()

router.post('/plan', generateCareerPlan)

export default router
