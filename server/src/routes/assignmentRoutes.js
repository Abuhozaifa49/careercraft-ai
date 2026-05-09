import { Router } from 'express'
import { generateAssignment } from '../controllers/assignmentController.js'

const router = Router()

router.post('/generate', generateAssignment)

export default router
