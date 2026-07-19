export default function Card({ children, className = '', ...props }) {
  return (
    <div
      className={`pixel-border bg-[var(--color-surface)] p-5 transition-colors ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
