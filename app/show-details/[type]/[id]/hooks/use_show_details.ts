import { notFound } from 'next/navigation'
import { tmdb, ShowDetails } from '@/lib/api/tmdb_client'
import { tmdbCache } from '@/lib/cache/tmdb_cache'

export async function useShowDetails(type: 'movie' | 'tv', id: string) {
  const showId = parseInt(id)
  
  if (isNaN(showId)) {
    notFound()
  }
  
  const cacheKey = `/${type}/${showId}`
  const cacheParams = {}
  
  let show = await tmdbCache.get<ShowDetails>(cacheKey, cacheParams)
  
  if (!show) {
    try {
      if (type === 'movie') {
        show = await tmdb.getMovieDetails(showId)
      } else {
        show = await tmdb.getTVDetails(showId)
      }
      await tmdbCache.set(cacheKey, cacheParams, show)
    } catch (error) {
      notFound()
    }
  }
  
  return {
    show,
    showId,
    type
  }
}