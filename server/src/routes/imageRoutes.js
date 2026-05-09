import { Router } from 'express'
import { generateImages } from '../controllers/imageController.js'

const router = Router()

router.post('/generate', generateImages)

export default router
