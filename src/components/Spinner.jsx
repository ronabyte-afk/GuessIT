export default function Spinner({ size = 'md' }) {
  const px = size === 'sm' ? 'h-4 w-4' : size === 'lg' ? 'h-8 w-8' : 'h-6 w-6'

  return (
    <div className="inline-flex items-center justify-center">
      <div
        className={`${px} border-3 border-[var(--color-border)] border-t-[var(--color-primary)]`}
        style={{ animation: 'spin 0.6s linear infinite' }}
      />
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </div>
  )
}
