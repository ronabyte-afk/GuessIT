export default function Alert({ type = 'error', message }) {
  if (!message) return null

  const styles = {
    error: 'border-[var(--color-wrong)] bg-[var(--color-wrong)]/10 text-[var(--color-wrong)]',
    success: 'border-[var(--color-correct)] bg-[var(--color-correct)]/10 text-[var(--color-correct)]',
  }

  return (
    <div className={`pixel-border mb-4 px-3 py-2 text-center text-[9px] font-bold ${styles[type]} anim-fade-in`}>
      {type === 'error' ? '!! ' : ''}{message}
    </div>
  )
}
