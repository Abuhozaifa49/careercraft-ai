import Portfolio from '../models/Portfolio.js'
import Resume from '../models/Resume.js'
import { asyncHandler } from '../middleware/asyncHandler.js'

export const getMyPortfolio = asyncHandler(async (req, res) => {
  const portfolio = await Portfolio.findOne({ user: req.user._id }).populate('resume')
  res.json(portfolio)
})

export const getPublicPortfolio = asyncHandler(async (req, res) => {
  const portfolio = await Portfolio.findOneAndUpdate(
    { username: req.params.username, published: true },
    { $inc: { views: 1 } },
    { new: true },
  ).populate('resume')
  if (!portfolio) {
    res.status(404)
    throw new Error('Portfolio not found')
  }
  res.json(portfolio)
})

export const upsertPortfolio = asyncHandler(async (req, res) => {
  const resume = req.body.resume ? await Resume.findOne({ _id: req.body.resume, user: req.user._id }) : null
  if (req.body.resume && !resume) {
    res.status(404)
    throw new Error('Resume not found')
  }
  const portfolio = await Portfolio.findOneAndUpdate(
    { user: req.user._id },
    { ...req.body, user: req.user._id },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true },
  )
  res.json(portfolio)
})
