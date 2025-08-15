import { tmdb, SearchResults } from '@/lib/api/tmdb_client'
import { tmdbCache } from '@/lib/cache/tmdb_cache'
import ShowGrid from '@/components/shows/ShowGrid'

export default async function TrendingSection() {
  try {
    const cacheKey = '/trending/all/week'
    const params = { page: 1 }
    
    let data = await tmdbCache.get<SearchResults>(cacheKey, params)
    
    if (!data) {
      data = await tmdb.getTrending('all', 'week')
      await tmdbCache.set(cacheKey, params, data)
    }
  
    return (
      <section>
        <h2 className="text-2xl font-semibold mb-4">Trending This Week</h2>
        <ShowGrid shows={data.results.slice(0, 8)} />
      </section>
    )
  } catch (error) {
    console.error('Failed to fetch trending:', error)
    return (
      <section>
        <h2 className="text-2xl font-semibold mb-4">Trending This Week</h2>
        <p className="text-muted-foreground">Unable to load trending shows. Please check your TMDB API key.</p>
      </section>
    )
  }
}