import { useState, useEffect } from 'react'
import { api } from '../utils/api'
import Card from '../components/Card'
import Spinner from '../components/Spinner'
import Alert from '../components/Alert'

const categories = [
  { key: '', label: 'ALL' },
  { key: 'logo', label: 'LOGO' },
  { key: 'flag', label: 'FLAG' },
  { key: 'country', label: 'MAP' },
  { key: 'animal', label: 'BEAST' },
]

const difficulties = [
  { key: '', label: 'ALL' },
  { key: 'easy', label: 'EASY' },
  { key: 'medium', label: 'MED' },
  { key: 'hard', label: 'HARD' },
]

export default function Leaderboard() {
  const [scores, setScores] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [category, setCategory] = useState('')
  const [difficulty, setDifficulty] = useState('')

  useEffect(() => {
    setLoading(true)
    setError('')
    const params = new URLSearchParams()
    if (category) params.set('category', category)
    if (difficulty) params.set('difficulty', difficulty)
    params.set('limit', '20')

    api.get(`/scores/leaderboard?${params}`)
      .then(setScores)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [category, difficulty])

  return (
    <div className="mx-auto max-w-lg px-4 py-12 text-center page-enter">
      <h1 className="mb-6 text-xl font-bold text-[var(--color-primary)]">LEADERBOARD</h1>

      {/* Filters */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <div className="flex gap-1">
          {categories.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setCategory(key)}
              className={`pixel-btn border-3 px-2 py-1.5 text-[8px] font-bold transition-all ${
                category === key
                  ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white'
                  : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-muted)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="flex gap-1">
          {difficulties.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setDifficulty(key)}
              className={`pixel-btn border-3 px-2 py-1.5 text-[8px] font-bold transition-all ${
                difficulty === key
                  ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white'
                  : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-muted)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <Alert type="error" message={error} />

      {loading ? (
        <div className="py-12"><Spinner size="lg" /></div>
      ) : scores.length === 0 ? (
        <Card>
          <p className="text-[9px] text-[var(--color-text-muted)]">NO SCORES YET</p>
        </Card>
      ) : (
        <Card>
          <div className="space-y-2">
            {scores.map((entry, i) => (
              <div
                key={entry._id}
                className={`flex items-center justify-between border-b-2 border-[var(--color-border)] px-3 py-2 text-[9px] last:border-0 anim-fade-in`}
                style={{ animationDelay: `${i * 0.03}s` }}
              >
                <div className="flex items-center gap-3">
                  <span className={`font-bold ${i < 3 ? 'text-[var(--color-warning)]' : 'text-[var(--color-text-muted)]'}`}>
                    {i === 0 ? '1ST' : i === 1 ? '2ND' : i === 2 ? '3RD' : `${i + 1}TH`}
                  </span>
                  <span className="font-bold text-[var(--color-text)]">
                    {entry.user?.username || '???'}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[7px] text-[var(--color-text-muted)]">
                    {entry.category.toUpperCase()} / {entry.difficulty.toUpperCase()}
                  </span>
                  <span className="font-bold text-[var(--color-primary)]">
                    {entry.score}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
