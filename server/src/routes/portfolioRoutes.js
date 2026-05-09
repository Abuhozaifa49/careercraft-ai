import { Router } from 'express'
import { getMyPortfolio, getPublicPortfolio, upsertPortfolio } from '../controllers/portfolioController.js'
import { protect } from '../middleware/authMiddleware.js'

const router = Router()

router.get('/public/:username', getPublicPortfolio)
router.get('/me', protect, getMyPortfolio)
router.put('/me', protect, upsertPortfolio)

export default router
