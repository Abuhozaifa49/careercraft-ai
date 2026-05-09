import User from '../models/User.js'
import { asyncHandler } from '../middleware/asyncHandler.js'
import { signToken } from '../utils/token.js'

const sanitizeUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  username: user.username,
  avatar: user.avatar,
})

export const signup = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body
  if (!name || !email || !password) {
    res.status(400)
    throw new Error('Name, email, and password are required')
  }
  const exists = await User.findOne({ email })
  if (exists) {
    res.status(409)
    throw new Error('Email is already registered')
  }
  const user = await User.create({ name, email, password })
  res.status(201).json({ user: sanitizeUser(user), token: signToken(user._id) })
})

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body
  const user = await User.findOne({ email }).select('+password')
  if (!user || !(await user.matchPassword(password))) {
    res.status(401)
    throw new Error('Invalid email or password')
  }
  res.json({ user: sanitizeUser(user), token: signToken(user._id) })
})

export const me = asyncHandler(async (req, res) => {
  res.json({ user: sanitizeUser(req.user) })
})
