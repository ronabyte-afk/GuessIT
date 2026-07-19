export default function Footer() {
  return (
    <footer className="pixel-border border-x-0 border-b-0 bg-[var(--color-surface)] py-5 text-center text-[8px] text-[var(--color-text-muted)]">
      <p>&copy; {new Date().getFullYear()} GUESS IT! -- BUILT WITH REACT + VITE</p>
    </footer>
  )
}
