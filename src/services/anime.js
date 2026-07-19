import axios from 'axios'
import { getOrFetch } from './cache'

const client = axios.create({ timeout: 8000 })

export async function getAnimeImage(query) {
  const key = `anime_${query.toLowerCase()}`
  return getOrFetch(key, async () => {
    const { data } = await client.get(
      `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(query)}&limit=1`
    )
    return data?.data?.[0]?.images?.jpg?.large_image_url
      || data?.data?.[0]?.images?.jpg?.image_url
      || null
  })
}

export async function getRandomAnimeImage() {
  const key = `anime_random_${Math.floor(Date.now() / 60000)}`
  return getOrFetch(key, async () => {
    const page = Math.floor(Math.random() * 5) + 1
    const { data } = await client.get(
      `https://api.jikan.moe/v4/top/anime?page=${page}&filter=bypopularity`
    )
    const items = data?.data || []
    const item = items[Math.floor(Math.random() * items.length)]
    return item?.images?.jpg?.large_image_url || item?.images?.jpg?.image_url || null
  })
}
