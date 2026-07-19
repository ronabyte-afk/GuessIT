import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import Card from '../components/Card'
import { playClick } from '../utils/sounds'

const categories = [
  { key: 'logo', label: 'LOGO', icon: '\u25C6' },
  { key: 'flag', label: 'FLAG', icon: '\u2691' },
  { key: 'country', label: 'MAP', icon: '\u2316' },
  { key: 'animal', label: 'BEAST', icon: '\u2606' },
]

const difficulties = ['easy', 'medium', 'hard']

export default function Home() {
  const [category, setCategory] = useState(
    () => localStorage.getItem('lastCategory') || categories[0].key
  )
  const [difficulty, setDifficulty] = useState(
    () => localStorage.getItem('lastDifficulty') || 'medium'
  )
  const navigate = useNavigate()

  const handleCategory = (key) => {
    playClick()
    setCategory(key)
    localStorage.setItem('lastCategory', key)
  }

  const handleDifficulty = (d) => {
    playClick()
    setDifficulty(d)
    localStorage.setItem('lastDifficulty', d)
  }

  const handlePlay = () => {
    playClick()
    navigate('/play', { state: { category, difficulty } })
  }

  const bestScore = Number(localStorage.getItem('bestScore') || '0')

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center">
      <div className="mb-10 anim-fade-in">
        <h1 className="mb-3 text-3xl font-bold leading-tight sm:text-4xl text-[var(--color-primary)]">
          GUESS IT!
        </h1>
        <p className="text-[10px] text-[var(--color-text-muted)] leading-relaxed">
          TEST YOUR WITS. CHOOSE WISELY.
        </p>
        {bestScore > 0 && (
          <p className="mt-3 text-[9px] text-[var(--color-warning)] anim-glow inline-block pixel-border px-3 py-1.5 bg-[var(--color-surface)]">
            BEST SCORE: {bestScore}
          </p>
        )}
      </div>

      <Card className="mx-auto max-w-md text-left anim-slide-up stagger-1">
        <div className="mb-6">
          <label className="mb-3 block text-[9px] font-bold text-[var(--color-text-muted)]">
            SELECT CATEGORY
          </label>
          <div className="grid grid-cols-2 gap-2">
            {categories.map(({ key, label, icon }, i) => (
              <button
                key={key}
                onClick={() => handleCategory(key)}
                className={`pixel-btn border-3 px-3 py-3 text-[9px] font-bold transition-all ${
                  category === key
                    ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white'
                    : 'border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] hover:border-[var(--color-text-muted)]'
                } anim-fade-in stagger-${i + 1}`}
              >
                {icon} {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <label className="mb-3 block text-[9px] font-bold text-[var(--color-text-muted)]">
            DIFFICULTY
          </label>
          <div className="flex gap-2">
            {difficulties.map((d, i) => (
              <button
                key={d}
                onClick={() => handleDifficulty(d)}
                className={`pixel-btn flex-1 border-3 px-3 py-3 text-[9px] font-bold uppercase transition-all ${
                  difficulty === d
                    ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white'
                    : 'border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] hover:border-[var(--color-text-muted)]'
                } anim-fade-in stagger-${i + 5}`}
              >
                {d === 'easy' ? '\u2605' : d === 'medium' ? '\u2605\u2605' : '\u2605\u2605\u2605'}
                <br />
                {d}
              </button>
            ))}
          </div>
        </div>

        <Button size="lg" className="w-full anim-slide-up stagger-3" onClick={handlePlay}>
          {'>> START <<'}
        </Button>
      </Card>
    </div>
  )
}
