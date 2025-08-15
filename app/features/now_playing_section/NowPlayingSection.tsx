import { tmdb, SearchResults } from '@/lib/api/tmdb_client'
import { tmdbCache } from '@/lib/cache/tmdb_cache'
import ShowGrid from '@/components/shows/ShowGrid'

export default async function NowPlayingSection() {
  try {
  const moviesCacheKey = '/movie/now_playing'
  const tvCacheKey = '/tv/airing_today'
  const params = { page: 1 }
  
  let moviesData = await tmdbCache.get<SearchResults>(moviesCacheKey, params)
  let tvData = await tmdbCache.get<SearchResults>(tvCacheKey, params)
  
  if (!moviesData) {
    moviesData = await tmdb.getNowPlayingMovies()
    await tmdbCache.set(moviesCacheKey, params, moviesData)
  }
  
  if (!tvData) {
    tvData = await tmdb.getAiringTodayTV()
    await tmdbCache.set(tvCacheKey, params, tvData)
  }
  
  const combinedShows = [
    ...moviesData.results.slice(0, 4),
    ...tvData.results.slice(0, 4)
  ]
  
    return (
      <section>
        <h2 className="text-2xl font-semibold mb-4">Now Playing & Airing Today</h2>
        <ShowGrid shows={combinedShows} />
      </section>
    )
  } catch (error) {
    console.error('Failed to fetch now playing:', error)
    return (
      <section>
        <h2 className="text-2xl font-semibold mb-4">Now Playing & Airing Today</h2>
        <p className="text-muted-foreground">Unable to load current shows.</p>
      </section>
    )
  }
}