import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { asyncHandler } from './asyncHandler.js'

export const protect = asyncHandler(async (req, _res, next) => {
  const header = req.headers.authorization
  if (!header?.startsWith('Bearer ')) {
    const error = new Error('Not authorized, token missing')
    error.statusCode = 401
    throw error
  }

  const token = header.split(' ')[1]
  const decoded = jwt.verify(token, process.env.JWT_SECRET || 'dev-secret-change-me')
  req.user = await User.findById(decoded.id).select('-password')
  if (!req.user) {
    const error = new Error('Not authorized, user not found')
    error.statusCode = 401
    throw error
  }
  next()
})
