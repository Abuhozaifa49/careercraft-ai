import { Router } from 'express'
import { createResume, deleteResume, getResume, getResumes, updateResume } from '../controllers/resumeController.js'
import { protect } from '../middleware/authMiddleware.js'

const router = Router()

router.use(protect)
router.route('/').get(getResumes).post(createResume)
router.route('/:id').get(getResume).put(updateResume).delete(deleteResume)

export default router
