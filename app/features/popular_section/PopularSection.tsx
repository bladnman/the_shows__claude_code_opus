import { tmdb, SearchResults } from '@/lib/api/tmdb_client'
import { tmdbCache } from '@/lib/cache/tmdb_cache'
import ShowGrid from '@/components/shows/ShowGrid'

export default async function PopularSection() {
  try {
  const moviesCacheKey = '/movie/popular'
  const tvCacheKey = '/tv/popular'
  const params = { page: 1 }
  
  let moviesData = await tmdbCache.get<SearchResults>(moviesCacheKey, params)
  let tvData = await tmdbCache.get<SearchResults>(tvCacheKey, params)
  
  if (!moviesData) {
    moviesData = await tmdb.getPopularMovies()
    await tmdbCache.set(moviesCacheKey, params, moviesData)
  }
  
  if (!tvData) {
    tvData = await tmdb.getPopularTV()
    await tmdbCache.set(tvCacheKey, params, tvData)
  }
  
  const combinedShows = [
    ...moviesData.results.slice(0, 4),
    ...tvData.results.slice(0, 4)
  ]
  
    return (
      <section>
        <h2 className="text-2xl font-semibold mb-4">Popular</h2>
        <ShowGrid shows={combinedShows} />
      </section>
    )
  } catch (error) {
    console.error('Failed to fetch popular:', error)
    return (
      <section>
        <h2 className="text-2xl font-semibold mb-4">Popular</h2>
        <p className="text-muted-foreground">Unable to load popular shows.</p>
      </section>
    )
  }
}