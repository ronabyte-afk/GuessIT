import { useState, useEffect } from 'react'
import { fetchImage } from '../services'

const PLACEHOLDER = null

export function useImage(imageSource) {
  const [url, setUrl] = useState(PLACEHOLDER)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!imageSource?.api || !imageSource?.query) {
      setLoading(false)
      setError(true)
      return
    }

    let cancelled = false
    setLoading(true)
    setError(false)
    setUrl(PLACEHOLDER)

    fetchImage(imageSource.api, imageSource.query)
      .then((result) => {
        if (!cancelled) {
          setUrl(result || PLACEHOLDER)
          setLoading(false)
          if (!result) setError(true)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setUrl(PLACEHOLDER)
          setLoading(false)
          setError(true)
        }
      })

    return () => { cancelled = true }
  }, [imageSource?.api, imageSource?.query])

  return { url, loading, error }
}
