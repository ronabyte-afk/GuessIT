const PREFIX = 'img_cache_'
const TTL = 24 * 60 * 60 * 1000

export function getCached(key) {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    if (!raw) return null
    const { value, timestamp } = JSON.parse(raw)
    if (Date.now() - timestamp > TTL) {
      localStorage.removeItem(PREFIX + key)
      return null
    }
    return value
  } catch {
    return null
  }
}

export function setCache(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify({ value, timestamp: Date.now() }))
  } catch {}
}

export function getOrFetch(key, fetcher) {
  const cached = getCached(key)
  if (cached !== null) return Promise.resolve(cached)
  return fetcher().then((value) => {
    setCache(key, value)
    return value
  })
}
