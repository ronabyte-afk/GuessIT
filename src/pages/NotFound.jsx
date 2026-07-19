import { Link } from 'react-router-dom'
import Button from '../components/Button'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-32 text-center page-enter">
      <p className="mb-4 text-5xl font-bold text-[var(--color-wrong)] anim-bounce">404</p>
      <h1 className="mb-2 text-lg font-bold">PAGE NOT FOUND</h1>
      <p className="mb-8 text-[9px] text-[var(--color-text-muted)] leading-relaxed">
        THIS AREA HAS NOT BEEN<br />UNLOCKED YET.
      </p>
      <Link to="/">
        <Button>{'<< GO BACK'}</Button>
      </Link>
    </div>
  )
}
