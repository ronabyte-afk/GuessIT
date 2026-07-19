import axios from 'axios'
import { getOrFetch } from './cache'

const client = axios.create({ timeout: 8000 })

export async function getDogImage(breed) {
  const key = `dog_${breed?.toLowerCase() || 'random'}`
  return getOrFetch(key, async () => {
    const url = breed
      ? `https://dog.ceo/api/breed/${encodeURIComponent(breed.toLowerCase())}/images/random`
      : 'https://dog.ceo/api/breeds/image/random'
    const { data } = await client.get(url)
    return data?.message || null
  })
}

export async function getRandomDogImage() {
  const key = `dog_random_${Math.floor(Date.now() / 60000)}`
  return getOrFetch(key, async () => {
    const { data } = await client.get('https://dog.ceo/api/breeds/image/random')
    return data?.message || null
  })
}
