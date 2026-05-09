import Resume from '../models/Resume.js'
import { asyncHandler } from '../middleware/asyncHandler.js'

export const getResumes = asyncHandler(async (req, res) => {
  const resumes = await Resume.find({ user: req.user._id }).sort('-updatedAt')
  res.json(resumes)
})

export const getResume = asyncHandler(async (req, res) => {
  const resume = await Resume.findOne({ _id: req.params.id, user: req.user._id })
  if (!resume) {
    res.status(404)
    throw new Error('Resume not found')
  }
  res.json(resume)
})

export const createResume = asyncHandler(async (req, res) => {
  const resume = await Resume.create({ ...req.body, user: req.user._id })
  res.status(201).json(resume)
})

export const updateResume = asyncHandler(async (req, res) => {
  const resume = await Resume.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, req.body, {
    new: true,
    runValidators: true,
  })
  if (!resume) {
    res.status(404)
    throw new Error('Resume not found')
  }
  res.json(resume)
})

export const deleteResume = asyncHandler(async (req, res) => {
  const resume = await Resume.findOneAndDelete({ _id: req.params.id, user: req.user._id })
  if (!resume) {
    res.status(404)
    throw new Error('Resume not found')
  }
  res.json({ message: 'Resume deleted' })
})
