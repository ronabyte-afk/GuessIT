import axios from 'axios'
import { getOrFetch } from './cache'

const client = axios.create({ timeout: 8000 })

export async function getFlagUrl(countryName) {
  const key = `flag_${countryName}`
  return getOrFetch(key, async () => {
    const { data } = await client.get(
      `https://restcountries.com/v3.1/name/${encodeURIComponent(countryName)}?fields=flags`
    )
    const entry = Array.isArray(data) ? data[0] : data
    return entry?.flags?.png || entry?.flags?.svg || null
  })
}

export async function getCountryInfo(countryName) {
  const key = `country_${countryName}`
  return getOrFetch(key, async () => {
    const { data } = await client.get(
      `https://restcountries.com/v3.1/name/${encodeURIComponent(countryName)}?fields=flags,maps`
    )
    const entry = Array.isArray(data) ? data[0] : data
    return entry?.flags?.png || entry?.flags?.svg || null
  })
}
