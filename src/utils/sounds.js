let audioCtx = null

function getCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)()
  }
  return audioCtx
}

function playTone(freq, duration, type = 'square', volume = 0.15) {
  try {
    const ctx = getCtx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = type
    osc.frequency.value = freq
    gain.gain.value = volume
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + duration)
  } catch {}
}

export function playClick() {
  playTone(800, 0.05, 'square', 0.08)
}

export function playCorrect() {
  const ctx = getCtx()
  const now = ctx.currentTime
  ;[523, 659, 784].forEach((freq, i) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'square'
    osc.frequency.value = freq
    gain.gain.value = 0.12
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1 + i * 0.08)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now + i * 0.08)
    osc.stop(now + 0.1 + i * 0.08)
  })
}

export function playWrong() {
  playTone(200, 0.25, 'sawtooth', 0.1)
  setTimeout(() => playTone(150, 0.3, 'sawtooth', 0.08), 100)
}

export function playTick() {
  playTone(1000, 0.03, 'square', 0.06)
}

export function playTimeUp() {
  const ctx = getCtx()
  const now = ctx.currentTime
  ;[400, 300, 200].forEach((freq, i) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'square'
    osc.frequency.value = freq
    gain.gain.value = 0.1
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15 + i * 0.12)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now + i * 0.12)
    osc.stop(now + 0.15 + i * 0.12)
  })
}

export function playSkip() {
  playTone(600, 0.06, 'square', 0.08)
  setTimeout(() => playTone(400, 0.06, 'square', 0.06), 60)
}

export function playHint() {
  playTone(880, 0.08, 'sine', 0.1)
  setTimeout(() => playTone(1100, 0.08, 'sine', 0.1), 80)
}

export function playGameOver() {
  const ctx = getCtx()
  const now = ctx.currentTime
  ;[523, 659, 784, 1047].forEach((freq, i) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'square'
    osc.frequency.value = freq
    gain.gain.value = 0.1
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2 + i * 0.15)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now + i * 0.15)
    osc.stop(now + 0.2 + i * 0.15)
  })
}

export function playNewBest() {
  const ctx = getCtx()
  const now = ctx.currentTime
  ;[784, 988, 1175, 1319, 1568].forEach((freq, i) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'square'
    osc.frequency.value = freq
    gain.gain.value = 0.1
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15 + i * 0.1)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now + i * 0.1)
    osc.stop(now + 0.15 + i * 0.1)
  })
}
