import { useState, useCallback, useMemo, useEffect, useRef } from 'react'
import questions from '../data/questions.json'

const TOTAL_QUESTIONS = 10
const CORRECT_POINTS = 10
const INCORRECT_POINTS = -5
const TIME_LIMIT = 15

function shuffle(array) {
  const arr = [...array]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

function pickQuestions(category, difficulty) {
  const pool = (questions[category] || []).filter(
    (q) => q.difficulty === difficulty
  )
  const fallback = questions[category] || []
  const source = pool.length >= TOTAL_QUESTIONS ? pool : fallback
  return shuffle(source).slice(0, TOTAL_QUESTIONS)
}

export function useGame(category, difficulty) {
  const [gameQuestions] = useState(() => pickQuestions(category, difficulty))
  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [maxStreak, setMaxStreak] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [hintUsed, setHintUsed] = useState(false)
  const [skipUsed, setSkipUsed] = useState(false)
  const [eliminatedChoices, setEliminatedChoices] = useState([])
  const [isFinished, setIsFinished] = useState(false)
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT)
  const timerRef = useRef(null)

  const question = gameQuestions[currentIndex]
  const totalQuestions = gameQuestions.length
  const questionNumber = currentIndex + 1

  const advanceQuestion = useCallback(() => {
    if (currentIndex + 1 >= totalQuestions) {
      setIsFinished(true)
    } else {
      setCurrentIndex((i) => i + 1)
      setSelectedAnswer(null)
      setIsAnswered(false)
      setEliminatedChoices([])
      setTimeLeft(TIME_LIMIT)
    }
  }, [currentIndex, totalQuestions])

  useEffect(() => {
    if (isAnswered || isFinished) {
      clearInterval(timerRef.current)
      return
    }

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current)
          setIsAnswered(true)
          setStreak(0)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timerRef.current)
  }, [currentIndex, isAnswered, isFinished])

  const shuffledChoices = useMemo(() => {
    if (!question) return []
    return shuffle(question.choices)
  }, [question])

  const visibleChoices = useMemo(
    () => shuffledChoices.filter((c) => !eliminatedChoices.includes(c)),
    [shuffledChoices, eliminatedChoices]
  )

  const answerQuestion = useCallback(
    (answer) => {
      if (isAnswered || isFinished) return

      setSelectedAnswer(answer)
      setIsAnswered(true)

      const correct = answer === question.answer

      if (correct) {
        setScore((s) => s + CORRECT_POINTS)
        setStreak((s) => {
          const next = s + 1
          setMaxStreak((m) => Math.max(m, next))
          return next
        })
        setCorrectCount((c) => c + 1)
      } else {
        setScore((s) => Math.max(0, s + INCORRECT_POINTS))
        setStreak(0)
      }
    },
    [isAnswered, isFinished, question]
  )

  const nextQuestion = useCallback(() => {
    if (isFinished) return
    advanceQuestion()
  }, [isFinished, advanceQuestion])

  const useHint = useCallback(() => {
    if (hintUsed || isAnswered || isFinished) return

    setHintUsed(true)

    const wrongChoices = question.choices.filter(
      (c) => c !== question.answer
    )
    const shuffled = shuffle(wrongChoices)
    const toEliminate = shuffled.slice(0, 2)
    setEliminatedChoices(toEliminate)
  }, [hintUsed, isAnswered, isFinished, question])

  const skipQuestion = useCallback(() => {
    if (isFinished || skipUsed) return
    setSkipUsed(true)
    setStreak(0)
    advanceQuestion()
  }, [isFinished, skipUsed, advanceQuestion])

  const endGame = useCallback(() => {
    clearInterval(timerRef.current)
    setIsFinished(true)
  }, [])

  useEffect(() => {
    if (!isFinished) return
    const best = Number(localStorage.getItem('bestScore') || '0')
    if (score > best) {
      localStorage.setItem('bestScore', String(score))
    }
  }, [isFinished, score])

  const stats = {
    score,
    streak,
    maxStreak,
    correctCount,
    totalAnswered: isAnswered ? currentIndex + 1 : currentIndex,
    totalQuestions,
    accuracy:
      totalQuestions > 0
        ? Math.round((correctCount / (isAnswered ? currentIndex + 1 : Math.max(currentIndex, 1))) * 100)
        : 0,
  }

  return {
    question,
    questionNumber,
    totalQuestions,
    score,
    streak,
    timeLeft,
    selectedAnswer,
    isAnswered,
    isFinished,
    shuffledChoices,
    visibleChoices,
    hintUsed,
    skipUsed,
    stats,
    answerQuestion,
    nextQuestion,
    useHint,
    skipQuestion,
    endGame,
    correctAnswer: question?.answer,
    bestScore: Number(localStorage.getItem('bestScore') || '0'),
  }
}
