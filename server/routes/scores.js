import { Router } from 'express'
import { body, query, validationResult } from 'express-validator'
import Score from '../models/Score.js'
import { auth } from '../middleware/auth.js'

const router = Router()

router.post(
  '/',
  auth,
  [
    body('score').isInt({ min: 0 }),
    body('correctCount').isInt({ min: 0 }),
    body('totalQuestions').isInt({ min: 1 }),
    body('category').isIn(['logo', 'flag', 'country', 'animal']),
    body('difficulty').isIn(['easy', 'medium', 'hard']),
    body('maxStreak').optional().isInt({ min: 0 }),
  ],
  async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: 'Invalid input', details: errors.array() })
    }

    try {
      const score = await Score.create({
        user: req.user._id,
        ...req.body,
      })
      res.status(201).json(score)
    } catch (err) {
      res.status(500).json({ error: 'Server error' })
    }
  }
)

router.get('/leaderboard', async (req, res) => {
  try {
    const { category, difficulty, limit = 20 } = req.query

    const filter = {}
    if (category) filter.category = category
    if (difficulty) filter.difficulty = difficulty

    const scores = await Score.find(filter)
      .sort({ score: -1 })
      .limit(Math.min(Number(limit), 100))
      .populate('user', 'username')

    res.json(scores)
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
})

router.get('/me', auth, async (req, res) => {
  try {
    const scores = await Score.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(20)

    const best = await Score.findOne({ user: req.user._id })
      .sort({ score: -1 })

    res.json({ scores, best })
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
})

export default router
