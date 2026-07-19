import { Router } from 'express'
import jwt from 'jsonwebtoken'
import { body, validationResult } from 'express-validator'
import User from '../models/User.js'

const router = Router()

function signToken(id) {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  })
}

router.post(
  '/register',
  [
    body('username').trim().isLength({ min: 3, max: 20 }),
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 6 }),
  ],
  async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: 'Invalid input', details: errors.array() })
    }

    try {
      const { username, email, password } = req.body

      const exists = await User.findOne({ $or: [{ email }, { username }] })
      if (exists) {
        const field = exists.email === email ? 'email' : 'username'
        return res.status(409).json({ error: `${field} already in use` })
      }

      const user = await User.create({ username, email, password })
      const token = signToken(user._id)

      res.status(201).json({
        token,
        user: { id: user._id, username: user.username, email: user.email },
      })
    } catch (err) {
      res.status(500).json({ error: 'Server error' })
    }
  }
)

router.post(
  '/login',
  [
    body('email').isEmail().normalizeEmail(),
    body('password').notEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: 'Invalid input', details: errors.array() })
    }

    try {
      const { email, password } = req.body

      const user = await User.findOne({ email }).select('+password')
      if (!user || !(await user.comparePassword(password))) {
        return res.status(401).json({ error: 'Invalid email or password' })
      }

      const token = signToken(user._id)

      res.json({
        token,
        user: { id: user._id, username: user.username, email: user.email },
      })
    } catch (err) {
      res.status(500).json({ error: 'Server error' })
    }
  }
)

export default router
