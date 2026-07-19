import { playClick } from '../utils/sounds'

const variants = {
  primary:
    'bg-[var(--color-primary)] text-white border-[color:rgba(0,0,0,0.3)] hover:brightness-110',
  secondary:
    'bg-[var(--color-surface)] text-[var(--color-text)] border-[var(--color-border)] hover:bg-[var(--color-border)]',
  danger:
    'bg-[var(--color-wrong)] text-white border-[color:rgba(0,0,0,0.3)] hover:brightness-110',
  success:
    'bg-[var(--color-correct)] text-white border-[color:rgba(0,0,0,0.3)] hover:brightness-110',
  warning:
    'bg-[var(--color-warning)] text-[#2d1b00] border-[color:rgba(0,0,0,0.3)] hover:brightness-110',
}

const sizes = {
  sm: 'px-3 py-1.5 text-[9px] leading-relaxed',
  md: 'px-4 py-2 text-[10px] leading-relaxed',
  lg: 'px-6 py-3 text-xs leading-relaxed',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  ...props
}) {
  const handleClick = (e) => {
    playClick()
    onClick?.(e)
  }

  return (
    <button
      className={`pixel-btn inline-flex items-center justify-center border-3 font-bold transition-all disabled:opacity-40 disabled:pointer-events-none ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={handleClick}
      {...props}
    >
      {children}
    </button>
  )
}
