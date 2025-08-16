import { notFound } from 'next/navigation'
import { useShowDetails } from './use_show_details'
import { tmdb } from '@/lib/api/tmdb_client'
import { tmdbCache } from '@/lib/cache/tmdb_cache'

jest.mock('next/navigation', () => ({
  notFound: jest.fn(),
}))

jest.mock('@/lib/api/tmdb_client', () => ({
  tmdb: {
    getMovieDetails: jest.fn(),
    getTVDetails: jest.fn(),
  },
  ShowDetails: {},
}))

jest.mock('@/lib/cache/tmdb_cache', () => ({
  tmdbCache: {
    get: jest.fn(),
    set: jest.fn(),
  },
}))

describe('useShowDetails', () => {
  const mockMovieData = {
    id: 123,
    title: 'Test Movie',
    overview: 'Test overview',
    vote_average: 8.5,
  }

  const mockTVData = {
    id: 456,
    name: 'Test TV Show',
    overview: 'TV overview',
    vote_average: 7.5,
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('Movie Details', () => {
    it('should return cached movie data when available', async () => {
      (tmdbCache.get as jest.Mock).mockResolvedValue(mockMovieData)

      const result = await useShowDetails('movie', '123')

      expect(result).toEqual({
        show: mockMovieData,
        showId: 123,
        type: 'movie',
      })
      expect(tmdbCache.get).toHaveBeenCalledWith('/movie/123', {})
      expect(tmdb.getMovieDetails).not.toHaveBeenCalled()
    })

    it('should fetch movie data from API when not cached', async () => {
      (tmdbCache.get as jest.Mock).mockResolvedValue(null)
      (tmdb.getMovieDetails as jest.Mock).mockResolvedValue(mockMovieData)

      const result = await useShowDetails('movie', '123')

      expect(result).toEqual({
        show: mockMovieData,
        showId: 123,
        type: 'movie',
      })
      expect(tmdb.getMovieDetails).toHaveBeenCalledWith(123)
      expect(tmdbCache.set).toHaveBeenCalledWith('/movie/123', {}, mockMovieData)
    })
  })

  describe('TV Show Details', () => {
    it('should return cached TV data when available', async () => {
      (tmdbCache.get as jest.Mock).mockResolvedValue(mockTVData)

      const result = await useShowDetails('tv', '456')

      expect(result).toEqual({
        show: mockTVData,
        showId: 456,
        type: 'tv',
      })
      expect(tmdbCache.get).toHaveBeenCalledWith('/tv/456', {})
      expect(tmdb.getTVDetails).not.toHaveBeenCalled()
    })

    it('should fetch TV data from API when not cached', async () => {
      (tmdbCache.get as jest.Mock).mockResolvedValue(null)
      (tmdb.getTVDetails as jest.Mock).mockResolvedValue(mockTVData)

      const result = await useShowDetails('tv', '456')

      expect(result).toEqual({
        show: mockTVData,
        showId: 456,
        type: 'tv',
      })
      expect(tmdb.getTVDetails).toHaveBeenCalledWith(456)
      expect(tmdbCache.set).toHaveBeenCalledWith('/tv/456', {}, mockTVData)
    })
  })

  describe('Error Handling', () => {
    it('should call notFound for invalid ID', async () => {
      await useShowDetails('movie', 'invalid-id')
      expect(notFound).toHaveBeenCalled()
    })

    it('should call notFound when API request fails', async () => {
      (tmdbCache.get as jest.Mock).mockResolvedValue(null)
      (tmdb.getMovieDetails as jest.Mock).mockRejectedValue(new Error('API Error'))

      await useShowDetails('movie', '123')
      expect(notFound).toHaveBeenCalled()
    })

    it('should handle NaN showId', async () => {
      await useShowDetails('movie', 'NaN')
      expect(notFound).toHaveBeenCalled()
    })
  })
})