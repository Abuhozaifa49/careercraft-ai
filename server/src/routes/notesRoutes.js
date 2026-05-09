import { Router } from 'express'
import { generateNotes } from '../controllers/notesController.js'

const router = Router()

router.post('/generate', generateNotes)

export default router
