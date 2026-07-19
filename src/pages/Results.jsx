import { useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Button from '../components/Button'
import Card from '../components/Card'
import Confetti from '../components/Confetti'
import { useAuth } from '../context/AuthContext'
import { api } from '../utils/api'
import { playGameOver, playNewBest } from '../utils/sounds'

export default function Results() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const { isLoggedIn } = useAuth()
  const [bestScore, setBestScore] = useState(() =>
    Number(localStorage.getItem('bestScore') || '0')
  )
  const [onlineBest, setOnlineBest] = useState(null)
  const [showConfetti, setShowConfetti] = useState(false)
  const [isNewBest, setIsNewBest] = useState(false)
  const [saveStatus, setSaveStatus] = useState(null)

  useEffect(() => {
    if (!state) navigate('/', { replace: true })
  }, [state, navigate])

  useEffect(() => {
    const currentBest = Number(localStorage.getItem('bestScore') || '0')
    setBestScore(currentBest)
    if (state?.score > 0 && state.score >= currentBest) {
      setIsNewBest(true)
      setShowConfetti(true)
      playNewBest()
    } else {
      playGameOver()
    }

    if (isLoggedIn) {
      api.get('/scores/me')
        .then((data) => {
          if (data.best) setOnlineBest(data.best.score)
        })
        .catch(() => {})
    }
  }, [])

  if (!state) return null

  const {
    score = 0,
    correctCount = 0,
    totalQuestions = 10,
    maxStreak = 0,
    category = 'logo',
    difficulty = 'medium',
    savedOnline,
  } = state

  const accuracy =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0

  const wrongCount = totalQuestions - correctCount

  const getRank = () => {
    if (accuracy >= 90) return { label: 'S RANK', color: 'text-[var(--color-warning)]' }
    if (accuracy >= 70) return { label: 'A RANK', color: 'text-[var(--color-correct)]' }
    if (accuracy >= 50) return { label: 'B RANK', color: 'text-[var(--color-primary)]' }
    if (accuracy >= 30) return { label: 'C RANK', color: 'text-[var(--color-text-muted)]' }
    return { label: 'D RANK', color: 'text-[var(--color-wrong)]' }
  }

  const rank = getRank()

  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center page-enter">
      <Confetti active={showConfetti} duration={4000} />

      <div className="mb-8 anim-slide-up">
        <h1 className="mb-2 text-2xl font-bold">GAME OVER</h1>
        <p className="text-[9px] text-[var(--color-text-muted)]">
          {category.toUpperCase()} -- {difficulty.toUpperCase()}
        </p>
      </div>

      {/* Rank */}
      <div className="mb-8 anim-fade-in stagger-2">
        <p className={`text-3xl font-bold ${rank.color} anim-bounce`}>
          {rank.label}
        </p>
        {isNewBest && (
          <p className="mt-2 text-[9px] text-[var(--color-warning)] anim-blink">
            NEW BEST SCORE!
          </p>
        )}
      </div>

      <div className="mx-auto grid max-w-xs grid-cols-2 gap-3 mb-6">
        <Card className="flex flex-col items-center anim-slide-up stagger-1">
          <span className="text-2xl font-bold text-[var(--color-primary)]">{score}</span>
          <span className="mt-1 text-[8px] text-[var(--color-text-muted)]">SCORE</span>
        </Card>

        <Card className="flex flex-col items-center anim-slide-up stagger-2">
          <span className="text-2xl font-bold text-[var(--color-primary)]">{accuracy}%</span>
          <span className="mt-1 text-[8px] text-[var(--color-text-muted)]">ACCURACY</span>
        </Card>
      </div>

      <Card className="mx-auto mb-8 max-w-xs anim-slide-up stagger-3">
        <div className="flex justify-around text-center text-[9px]">
          <div>
            <p className="text-sm font-bold text-[var(--color-correct)]">{correctCount}</p>
            <p className="text-[7px] text-[var(--color-text-muted)]">RIGHT</p>
          </div>
          <div>
            <p className="text-sm font-bold text-[var(--color-wrong)]">{wrongCount}</p>
            <p className="text-[7px] text-[var(--color-text-muted)]">WRONG</p>
          </div>
          <div>
            <p className="text-sm font-bold text-[var(--color-warning)]">{maxStreak}</p>
            <p className="text-[7px] text-[var(--color-text-muted)]">STREAK</p>
          </div>
        </div>

        <div className="mt-3 border-t-2 border-[var(--color-border)] pt-3 space-y-1">
          {bestScore > 0 && (
            <div className="text-center">
              <p className="text-[7px] text-[var(--color-text-muted)]">LOCAL BEST</p>
              <p className="text-sm font-bold text-[var(--color-primary)]">{bestScore}</p>
            </div>
          )}
          {isLoggedIn && onlineBest !== null && (
            <div className="text-center">
              <p className="text-[7px] text-[var(--color-text-muted)]">ONLINE BEST</p>
              <p className="text-sm font-bold text-[var(--color-warning)]">{onlineBest}</p>
            </div>
          )}
          {isLoggedIn && (
            <div className="text-center">
              <p className={`text-[8px] font-bold ${savedOnline ? 'text-[var(--color-correct)]' : 'text-[var(--color-text-muted)]'}`}>
                {savedOnline ? 'SAVED ONLINE' : 'PLAY TO SAVE'}
              </p>
            </div>
          )}
          {!isLoggedIn && (
            <div className="text-center">
              <p className="text-[7px] text-[var(--color-text-muted)]">
                LOGIN TO SAVE SCORES ONLINE
              </p>
            </div>
          )}
        </div>
      </Card>

      <div className="flex justify-center gap-3 anim-slide-up stagger-4">
        <Button onClick={() => navigate('/play', { state: { category, difficulty } })}>
          {'>> RETRY <<'}
        </Button>
        <Button variant="secondary" onClick={() => navigate('/')}>
          HOME
        </Button>
      </div>
    </div>
  )
}
