import axios from 'axios'
import { getOrFetch } from './cache'

const client = axios.create({ timeout: 8000 })

export async function getPokemonImage(name) {
  const key = `pokemon_${name.toLowerCase()}`
  return getOrFetch(key, async () => {
    const { data } = await client.get(
      `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(name.toLowerCase())}`
    )
    return data?.sprites?.other?.['official-artwork']?.front_default
      || data?.sprites?.front_default
      || null
  })
}
