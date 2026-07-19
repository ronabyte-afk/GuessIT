import axios from 'axios'
import { getOrFetch } from './cache'

const client = axios.create({ timeout: 8000 })

export async function getCatImage(breed) {
  const key = `cat_${breed?.toLowerCase() || 'random'}`
  return getOrFetch(key, async () => {
    const url = breed
      ? `https://api.thecatapi.com/v1/images/search?breed_ids=${encodeURIComponent(breed)}&limit=1`
      : 'https://api.thecatapi.com/v1/images/search?limit=1'
    const { data } = await client.get(url)
    return Array.isArray(data) && data[0]?.url ? data[0].url : null
  })
}

export async function getRandomCatImage() {
  const key = `cat_random_${Math.floor(Date.now() / 60000)}`
  return getOrFetch(key, async () => {
    const { data } = await client.get('https://api.thecatapi.com/v1/images/search?limit=1')
    return Array.isArray(data) && data[0]?.url ? data[0].url : null
  })
}
