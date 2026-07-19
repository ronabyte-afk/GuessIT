const serviceMap = {
  flag: (query) => import('./countries').then((m) => m.getFlagUrl(query)),
  country: (query) => import('./countries').then((m) => m.getCountryInfo(query)),
  pokemon: (query) => import('./pokemon').then((m) => m.getPokemonImage(query)),
  dog: (query) => import('./dogs').then((m) => m.getDogImage(query)),
  cat: (query) => import('./cats').then((m) => m.getCatImage(query)),
  meal: (query) => import('./meals').then((m) => m.getMealImage(query)),
  anime: (query) => import('./anime').then((m) => m.getAnimeImage(query)),
  movie: (query) => import('./movies').then((m) => m.getMovieImage(query)),
}

export function fetchImage(api, query) {
  const fn = serviceMap[api]
  if (!fn) return Promise.resolve(null)
  return fn(query)
}
