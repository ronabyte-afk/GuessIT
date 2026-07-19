import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Button from '../components/Button'
import Card from '../components/Card'
import Alert from '../components/Alert'
import Spinner from '../components/Spinner'

export default function Register() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await register(username, email, password)
      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-sm px-4 py-16 text-center page-enter">
      <h1 className="mb-6 text-xl font-bold text-[var(--color-primary)]">REGISTER</h1>

      <Card>
        <Alert type="error" message={error} />

        <form onSubmit={handleSubmit} className="text-left">
          <div className="mb-4">
            <label className="mb-2 block text-[8px] font-bold text-[var(--color-text-muted)]">USERNAME</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              minLength={3}
              maxLength={20}
              className="w-full border-3 border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-[10px] font-bold outline-none focus:border-[var(--color-primary)]"
            />
          </div>

          <div className="mb-4">
            <label className="mb-2 block text-[8px] font-bold text-[var(--color-text-muted)]">EMAIL</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border-3 border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-[10px] font-bold outline-none focus:border-[var(--color-primary)]"
            />
          </div>

          <div className="mb-6">
            <label className="mb-2 block text-[8px] font-bold text-[var(--color-text-muted)]">PASSWORD</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="w-full border-3 border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-[10px] font-bold outline-none focus:border-[var(--color-primary)]"
            />
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={submitting}>
            {submitting ? <Spinner size="sm" /> : '>> REGISTER <<'}
          </Button>
        </form>

        <p className="mt-4 text-[8px] text-[var(--color-text-muted)]">
          HAVE AN ACCOUNT?{' '}
          <Link to="/login" className="text-[var(--color-primary)] hover:underline">
            LOGIN
          </Link>
        </p>
      </Card>
    </div>
  )
}
