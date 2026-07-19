import mongoose from 'mongoose'

const scoreSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    score: {
      type: Number,
      required: true,
      min: 0,
    },
    correctCount: {
      type: Number,
      required: true,
      min: 0,
    },
    totalQuestions: {
      type: Number,
      required: true,
      min: 1,
    },
    category: {
      type: String,
      required: true,
      enum: ['logo', 'flag', 'country', 'animal'],
    },
    difficulty: {
      type: String,
      required: true,
      enum: ['easy', 'medium', 'hard'],
    },
    maxStreak: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
)

scoreSchema.index({ score: -1 })

export default mongoose.model('Score', scoreSchema)
