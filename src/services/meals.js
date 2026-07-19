import axios from 'axios'
import { getOrFetch } from './cache'

const client = axios.create({ timeout: 8000 })

export async function getMealImage(name) {
  const key = `meal_${name.toLowerCase()}`
  return getOrFetch(key, async () => {
    const { data } = await client.get(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(name)}`
    )
    const meal = data?.meals?.[0]
    return meal?.strMealThumb || null
  })
}

export async function getRandomMealImage() {
  const key = `meal_random_${Math.floor(Date.now() / 60000)}`
  return getOrFetch(key, async () => {
    const { data } = await client.get('https://www.themealdb.com/api/json/v1/1/random.php')
    const meal = data?.meals?.[0]
    return meal?.strMealThumb || null
  })
}
