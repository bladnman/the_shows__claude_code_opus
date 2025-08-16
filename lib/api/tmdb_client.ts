import axios, { AxiosInstance } from 'axios'
import { z } from 'zod'

const ShowSchema = z.object({
  id: z.number(),
  title: z.string().optional(),
  name: z.string().optional(),
  overview: z.string().nullable().optional(),
  poster_path: z.string().nullable().optional(),
  backdrop_path: z.string().nullable().optional(),
  release_date: z.string().optional(),
  first_air_date: z.string().optional(),
  vote_average: z.number().optional().default(0),
  vote_count: z.number().optional().default(0),
  popularity: z.number().optional().default(0),
  genre_ids: z.array(z.number()).optional(),
  media_type: z.enum(['movie', 'tv', 'person']).optional(),
  known_for: z.array(z.any()).optional(), // for person results
})

const SearchResultsSchema = z.object({
  page: z.number(),
  results: z.array(ShowSchema),
  total_pages: z.number(),
  total_results: z.number(),
})

const ShowDetailsSchema = ShowSchema.extend({
  genres: z.array(z.object({
    id: z.number(),
    name: z.string(),
  })).optional(),
  runtime: z.number().optional(),
  number_of_seasons: z.number().optional(),
  number_of_episodes: z.number().optional(),
  status: z.string().optional(),
  trailer_key: z.string().nullable().optional(),
})

export type Show = z.infer<typeof ShowSchema>
export type SearchResults = z.infer<typeof SearchResultsSchema>
export type ShowDetails = z.infer<typeof ShowDetailsSchema>

export class TMDBClient {
  private client: AxiosInstance
  
  constructor() {
    const apiKey = process.env.TMDB_API_KEY
    const baseURL = process.env.TMDB_API_BASE_URL || 'https://api.themoviedb.org/3'
    
    if (!apiKey) {
      throw new Error('TMDB_API_KEY is not set')
    }
    
    this.client = axios.create({
      baseURL,
      params: {
        api_key: apiKey,
      },
    })
  }
  
  async searchMulti(query: string, page = 1): Promise<SearchResults> {
    const { data } = await this.client.get('/search/multi', {
      params: { query, page },
    })
    const parsed = SearchResultsSchema.parse(data)
    // Filter out person results, keep only movies and TV shows
    parsed.results = parsed.results.filter(item => item.media_type !== 'person')
    return parsed
  }
  
  async searchMovies(query: string, page = 1): Promise<SearchResults> {
    const { data } = await this.client.get('/search/movie', {
      params: { query, page },
    })
    const results = SearchResultsSchema.parse(data)
    results.results = results.results.map(r => ({ ...r, media_type: 'movie' as const }))
    return results
  }
  
  async searchTV(query: string, page = 1): Promise<SearchResults> {
    const { data } = await this.client.get('/search/tv', {
      params: { query, page },
    })
    const results = SearchResultsSchema.parse(data)
    results.results = results.results.map(r => ({ ...r, media_type: 'tv' as const }))
    return results
  }
  
  async getTrending(mediaType: 'all' | 'movie' | 'tv' = 'all', timeWindow: 'day' | 'week' = 'week'): Promise<SearchResults> {
    const { data } = await this.client.get(`/trending/${mediaType}/${timeWindow}`)
    return SearchResultsSchema.parse(data)
  }
  
  async getPopularMovies(page = 1): Promise<SearchResults> {
    const { data } = await this.client.get('/movie/popular', {
      params: { page },
    })
    const results = SearchResultsSchema.parse(data)
    results.results = results.results.map(r => ({ ...r, media_type: 'movie' as const }))
    return results
  }
  
  async getPopularTV(page = 1): Promise<SearchResults> {
    const { data } = await this.client.get('/tv/popular', {
      params: { page },
    })
    const results = SearchResultsSchema.parse(data)
    results.results = results.results.map(r => ({ ...r, media_type: 'tv' as const }))
    return results
  }
  
  async getNowPlayingMovies(page = 1): Promise<SearchResults> {
    const { data } = await this.client.get('/movie/now_playing', {
      params: { page },
    })
    const results = SearchResultsSchema.parse(data)
    results.results = results.results.map(r => ({ ...r, media_type: 'movie' as const }))
    return results
  }
  
  async getAiringTodayTV(page = 1): Promise<SearchResults> {
    const { data } = await this.client.get('/tv/airing_today', {
      params: { page },
    })
    const results = SearchResultsSchema.parse(data)
    results.results = results.results.map(r => ({ ...r, media_type: 'tv' as const }))
    return results
  }
  
  async getMovieDetails(id: number): Promise<ShowDetails> {
    const [details, videos] = await Promise.all([
      this.client.get(`/movie/${id}`),
      this.client.get(`/movie/${id}/videos`)
    ])
    
    const trailer = videos.data.results?.find(
      (v: any) => v.type === 'Trailer' && v.site === 'YouTube'
    ) || videos.data.results?.[0]
    
    return ShowDetailsSchema.parse({ 
      ...details.data, 
      media_type: 'movie',
      trailer_key: trailer?.key || null
    })
  }
  
  async getTVDetails(id: number): Promise<ShowDetails> {
    const [details, videos] = await Promise.all([
      this.client.get(`/tv/${id}`),
      this.client.get(`/tv/${id}/videos`)
    ])
    
    const trailer = videos.data.results?.find(
      (v: any) => v.type === 'Trailer' && v.site === 'YouTube'
    ) || videos.data.results?.[0]
    
    return ShowDetailsSchema.parse({ 
      ...details.data, 
      media_type: 'tv',
      trailer_key: trailer?.key || null
    })
  }
  
  getImageUrl(path: string | null, size: 'w200' | 'w300' | 'w500' | 'original' = 'w500'): string | null {
    if (!path) return null
    return `https://image.tmdb.org/t/p/${size}${path}`
  }
}

export const tmdb = new TMDBClient()