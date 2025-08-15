import { tmdb, SearchResults as SearchResultsType } from '@/lib/api/tmdb_client'
import { tmdbCache } from '@/lib/cache/tmdb_cache'
import ShowGrid from '@/components/shows/ShowGrid'

interface SearchResultsProps {
  query: string
  type: string
  page: number
}

export default async function SearchResults({ query, type, page }: SearchResultsProps) {
  const cacheKey = `/search/${type}`
  const params = { query, page }
  
  let data = await tmdbCache.get<SearchResultsType>(cacheKey, params)
  
  if (!data) {
    if (type === 'movie') {
      data = await tmdb.searchMovies(query, page)
    } else if (type === 'tv') {
      data = await tmdb.searchTV(query, page)
    } else {
      data = await tmdb.searchMulti(query, page)
    }
    await tmdbCache.set(cacheKey, params, data)
  }
  
  if (!data || data.results.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">No results found for "{query}"</p>
      </div>
    )
  }
  
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Found {data.total_results} results
      </p>
      <ShowGrid shows={data.results} />
      
      {data.total_pages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          {page > 1 && (
            <a
              href={`/search?q=${encodeURIComponent(query)}&type=${type}&page=${page - 1}`}
              className="px-4 py-2 border rounded-md hover:bg-muted"
            >
              Previous
            </a>
          )}
          <span className="px-4 py-2">
            Page {page} of {data.total_pages}
          </span>
          {page < data.total_pages && (
            <a
              href={`/search?q=${encodeURIComponent(query)}&type=${type}&page=${page + 1}`}
              className="px-4 py-2 border rounded-md hover:bg-muted"
            >
              Next
            </a>
          )}
        </div>
      )}
    </div>
  )
}