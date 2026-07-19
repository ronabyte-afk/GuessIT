import axios from 'axios'
import { getOrFetch } from './cache'

const client = axios.create({ timeout: 8000 })
const BASE = 'https://api.themoviedb.org/3'
const IMG_BASE = 'https://image.tmdb.org/t/p/w500'

function getKey() {
  return import.meta.env.VITE_TMDB_API_KEY || ''
}

export async function getMovieImage(title) {
  const key = `movie_${title.toLowerCase()}`
  return getOrFetch(key, async () => {
    const apiKey = getKey()
    if (!apiKey) return null
    const { data } = await client.get(
      `${BASE}/search/movie?api_key=${apiKey}&query=${encodeURIComponent(title)}`
    )
    const poster = data?.results?.[0]?.poster_path
    return poster ? `${IMG_BASE}${poster}` : null
  })
}

export async function getTrendingMovieImage() {
  const key = `movie_trending_${Math.floor(Date.now() / 3600000)}`
  return getOrFetch(key, async () => {
    const apiKey = getKey()
    if (!apiKey) return null
    const { data } = await client.get(
      `${BASE}/trending/movie/week?api_key=${apiKey}`
    )
    const items = data?.results || []
    const item = items[Math.floor(Math.random() * items.length)]
    return item?.poster_path ? `${IMG_BASE}${item.poster_path}` : null
  })
}
