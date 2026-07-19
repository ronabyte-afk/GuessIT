export default function ProgressBar({ value = 0, max = 100, className = '' }) {
  const percent = Math.min(Math.max((value / max) * 100, 0), 100)

  return (
    <div
      className={`h-4 w-full overflow-hidden border-2 border-[var(--color-border)] bg-[var(--color-surface)] ${className}`}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
    >
      <div
        className="h-full bg-[var(--color-primary)] transition-all duration-300 ease-linear"
        style={{ width: `${percent}%` }}
      />
    </div>
  )
}
