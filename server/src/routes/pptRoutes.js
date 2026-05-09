import { Router } from 'express'
import { downloadPpt, generatePptOutline } from '../controllers/pptController.js'

const router = Router()

router.post('/generate', generatePptOutline)
router.post('/download', downloadPpt)

export default router
