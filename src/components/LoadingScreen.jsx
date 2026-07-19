import { useState, useEffect } from 'react'

const FRAMES = ['[    ]', '[=   ]', '[==  ]', '[=== ]', '[====]']

export default function LoadingScreen({ onComplete }) {
  const [frame, setFrame] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setFrame((f) => {
        if (f >= FRAMES.length - 1) {
          clearInterval(interval)
          setTimeout(() => {
            setVisible(false)
            onComplete?.()
          }, 300)
          return f
        }
        return f + 1
      })
    }, 200)
    return () => clearInterval(interval)
  }, [onComplete])

  if (!visible) return null

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--color-bg)]">
      <p className="mb-4 text-2xl font-bold text-[var(--color-primary)]">
        GUESS IT!
      </p>
      <p className="mb-6 font-mono text-sm text-[var(--color-text-muted)]">
        LOADING...
      </p>
      <p className="font-mono text-lg tracking-widest text-[var(--color-primary)]">
        {FRAMES[frame]}
      </p>
    </div>
  )
}
