import { Link, useLocation } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'
import { playClick } from '../utils/sounds'

const navLinks = [
  { to: '/', label: 'HOME' },
  { to: '/play', label: 'PLAY' },
  { to: '/leaderboard', label: 'TOP' },
]

export default function Navbar() {
  const { dark, toggleTheme } = useTheme()
  const { user, isLoggedIn, logout } = useAuth()
  const location = useLocation()

  return (
    <nav className="pixel-border border-x-0 border-t-0 bg-[var(--color-surface)]">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link
          to="/"
          className="text-sm font-bold text-[var(--color-primary)] hover:brightness-110"
        >
          GUESS IT!
        </Link>

        <div className="flex items-center gap-4">
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              onClick={playClick}
              className={`text-[9px] font-bold transition-colors hover:text-[var(--color-primary)] ${
                location.pathname === to
                  ? 'text-[var(--color-primary)]'
                  : 'text-[var(--color-text-muted)]'
              }`}
            >
              {label}
            </Link>
          ))}

          {isLoggedIn ? (
            <div className="flex items-center gap-2">
              <span className="text-[8px] font-bold text-[var(--color-warning)]">
                {user?.username?.toUpperCase()}
              </span>
              <button
                onClick={() => { playClick(); logout() }}
                className="pixel-btn border-3 border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-1.5 text-[8px] font-bold text-[var(--color-text-muted)] hover:border-[var(--color-wrong)] hover:text-[var(--color-wrong)]"
              >
                OUT
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                onClick={playClick}
                className="text-[8px] font-bold text-[var(--color-text-muted)] hover:text-[var(--color-primary)]"
              >
                LOGIN
              </Link>
              <Link
                to="/register"
                onClick={playClick}
                className="pixel-btn border-3 border-[var(--color-primary)] bg-[var(--color-primary)] px-2 py-1.5 text-[8px] font-bold text-white"
              >
                JOIN
              </Link>
            </div>
          )}

          <button
            onClick={() => { playClick(); toggleTheme() }}
            className="pixel-btn border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-1.5 text-[10px]"
            aria-label="Toggle theme"
          >
            {dark ? '\u2600' : '\u263E'}
          </button>
        </div>
      </div>
    </nav>
  )
}
