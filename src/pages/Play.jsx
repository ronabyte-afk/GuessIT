import { useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useState, useRef } from 'react'
import Button from '../components/Button'
import Card from '../components/Card'
import ProgressBar from '../components/ProgressBar'
import { useGame } from '../hooks/useGame'
import { useImage } from '../hooks/useImage'
import { useAuth } from '../context/AuthContext'
import { api } from '../utils/api'
import { playCorrect, playWrong, playTick, playTimeUp } from '../utils/sounds'

export default function Play() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const category = state?.category || 'logo'
  const difficulty = state?.difficulty || 'medium'
  const { isLoggedIn } = useAuth()

  const game = useGame(category, difficulty)
  const { url: imageUrl, loading: imageLoading, error: imageError } = useImage(game.question?.imageSource)

  const [feedbackClass, setFeedbackClass] = useState('')
  const [scorePop, setScorePop] = useState(false)
  const [questionKey, setQuestionKey] = useState(0)
  const [saveStatus, setSaveStatus] = useState(null)
  const prevQuestionRef = useRef(game.questionNumber)
  const savedRef = useRef(false)

  // Save score when game finishes
  useEffect(() => {
    if (game.isFinished && game.question && !savedRef.current) {
      savedRef.current = true

      if (isLoggedIn) {
        setSaveStatus('saving')
        api.post('/scores', {
          score: game.stats.score,
          correctCount: game.stats.correctCount,
          totalQuestions: game.stats.totalQuestions,
          maxStreak: game.stats.maxStreak,
          category,
          difficulty,
        })
          .then(() => setSaveStatus('saved'))
          .catch(() => setSaveStatus('error'))
      }

      navigate('/results', {
        state: {
          score: game.stats.score,
          correctCount: game.stats.correctCount,
          totalQuestions: game.stats.totalQuestions,
          maxStreak: game.stats.maxStreak,
          category,
          difficulty,
          savedOnline: isLoggedIn && saveStatus !== 'error',
        },
      })
    }
  }, [game.isFinished])

  useEffect(() => {
    if (!state) navigate('/', { replace: true })
  }, [state, navigate])

  // New question animation
  useEffect(() => {
    if (game.questionNumber !== prevQuestionRef.current) {
      prevQuestionRef.current = game.questionNumber
      setQuestionKey((k) => k + 1)
    }
  }, [game.questionNumber])

  // Feedback effects
  useEffect(() => {
    if (!game.isAnswered) {
      setFeedbackClass('')
      return
    }

    const isTimeout = game.timeLeft === 0 && !game.selectedAnswer
    const isCorrect = game.selectedAnswer === game.correctAnswer

    if (isTimeout) {
      playTimeUp()
      setFeedbackClass('anim-shake')
    } else if (isCorrect) {
      playCorrect()
      setFeedbackClass('anim-flash-green')
    } else {
      playWrong()
      setFeedbackClass('anim-shake')
    }

    setScorePop(true)
    const t = setTimeout(() => setScorePop(false), 400)
    return () => clearTimeout(t)
  }, [game.isAnswered])

  // Timer tick sound
  useEffect(() => {
    if (game.timeLeft <= 5 && game.timeLeft > 0 && !game.isAnswered) {
      playTick()
    }
  }, [game.timeLeft])

  if (!game.question) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-[10px] text-[var(--color-text-muted)] anim-pulse-slow">
        LOADING QUESTIONS...
      </div>
    )
  }

  return (
    <div className={`mx-auto max-w-2xl px-4 py-6 page-enter ${feedbackClass}`}>
      {/* Top bar */}
      <div className="mb-4 flex items-center justify-between text-[9px]">
        <span className="font-bold text-[var(--color-text-muted)]">
          Q{game.questionNumber}/{game.totalQuestions}
        </span>
        <span
          className={`font-bold tabular-nums ${
            game.timeLeft <= 5 && !game.isAnswered
              ? 'text-[var(--color-wrong)] anim-pulse-slow'
              : 'text-[var(--color-primary)]'
          }`}
        >
          {game.timeLeft > 0 ? `${game.timeLeft}s` : 'TIME!'}
        </span>
        <div className="flex gap-3">
          <span>
            PTS:<span className={`font-bold ${scorePop ? 'anim-score-pop inline-block' : ''}`}>{game.stats.score}</span>
          </span>
          <span>
            STR:<span className="font-bold">{game.stats.streak}</span>
          </span>
        </div>
      </div>

      {/* Progress */}
      <ProgressBar
        value={game.questionNumber}
        max={game.totalQuestions}
        className="mb-6"
      />

      {/* Question image */}
      <Card className={`mb-6 flex items-center justify-center anim-fade-in overflow-hidden`} key={questionKey}>
        <div className="flex h-40 w-full items-center justify-center border-2 border-dashed border-[var(--color-border)]">
          {imageLoading ? (
            <span className="text-[8px] text-[var(--color-text-muted)] anim-pulse-slow">LOADING IMAGE...</span>
          ) : imageError || !imageUrl ? (
            <span className="text-[8px] text-[var(--color-text-muted)]">[ IMAGE ]</span>
          ) : (
            <img
              src={imageUrl}
              alt="Question"
              className="h-40 w-full object-contain p-2"
              loading="eager"
            />
          )}
        </div>
      </Card>

      {/* Answer buttons */}
      <div className="mb-5 grid grid-cols-1 gap-2 sm:grid-cols-2" key={`choices-${questionKey}`}>
        {game.shuffledChoices.map((choice, i) => {
          const isEliminated = !game.visibleChoices.includes(choice)
          const isSelected = game.selectedAnswer === choice
          const isCorrect = choice === game.correctAnswer

          let btnClass =
            'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-primary)]'

          if (game.isAnswered) {
            if (isCorrect) {
              btnClass = 'border-[var(--color-correct)] bg-[var(--color-correct)]/15 text-[var(--color-correct)]'
            } else if (isSelected && !isCorrect) {
              btnClass = 'border-[var(--color-wrong)] bg-[var(--color-wrong)]/15 text-[var(--color-wrong)]'
            } else {
              btnClass = 'border-[var(--color-border)] bg-[var(--color-surface)] opacity-40'
            }
          }

          if (isEliminated && !game.isAnswered) {
            btnClass = 'border-[var(--color-border)] bg-[var(--color-surface)] opacity-20 pointer-events-none line-through'
          }

          return (
            <button
              key={choice}
              onClick={() => game.answerQuestion(choice)}
              disabled={game.isAnswered || isEliminated}
              className={`pixel-btn border-3 px-3 py-3 text-left text-[9px] font-bold transition-all ${btnClass} anim-fade-in stagger-${i + 1}`}
            >
              {String.fromCharCode(65 + i)}. {choice}
            </button>
          )
        })}
      </div>

      {/* Feedback text */}
      {game.isAnswered && (
        <p className="mb-4 text-center text-[10px] font-bold anim-fade-in">
          {game.timeLeft === 0 && !game.selectedAnswer ? (
            <span className="text-[var(--color-wrong)]">{'TIME UP!'} -- {game.correctAnswer}</span>
          ) : game.selectedAnswer === game.correctAnswer ? (
            <span className="text-[var(--color-correct)]">CORRECT! +10</span>
          ) : (
            <span className="text-[var(--color-wrong)]">
              WRONG! -5 -- {game.correctAnswer}
            </span>
          )}
        </p>
      )}

      {/* Action buttons */}
      <div className="flex justify-center gap-2">
        {!game.isAnswered && (
          <>
            <Button
              variant="warning"
              size="sm"
              onClick={game.useHint}
              disabled={game.hintUsed}
            >
              {game.hintUsed ? 'NO HINT' : 'HINT'}
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={game.skipQuestion}
              disabled={game.skipUsed}
            >
              {game.skipUsed ? 'NO SKIP' : 'SKIP'}
            </Button>
          </>
        )}

        {game.isAnswered && (
          <Button size="sm" onClick={game.nextQuestion}>
            {game.questionNumber >= game.totalQuestions ? '>> RESULTS' : '>> NEXT'}
          </Button>
        )}

        {!game.isAnswered && (
          <Button variant="danger" size="sm" onClick={game.endGame}>
            QUIT
          </Button>
        )}
      </div>
    </div>
  )
}
