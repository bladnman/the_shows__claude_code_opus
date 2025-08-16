import { renderHook, act, waitFor } from '@testing-library/react'
import { useShowActions } from './use_show_actions'
import { useSession } from '@/components/providers/SessionProvider'

jest.mock('@/components/providers/SessionProvider', () => ({
  useSession: jest.fn(),
}))

global.fetch = jest.fn()

describe('useShowActions', () => {
  const mockShowParams = {
    showId: 123,
    mediaType: 'movie',
    title: 'Test Movie',
    posterPath: '/poster.jpg',
    releaseDate: '2024-01-01',
    overview: 'Test overview',
  }

  beforeEach(() => {
    jest.clearAllMocks()
    ;(fetch as jest.Mock).mockClear()
  })

  describe('Initial State', () => {
    it('should initialize with default state', () => {
      (useSession as jest.Mock).mockReturnValue({ userId: null })

      const { result } = renderHook(() => useShowActions(mockShowParams))

      expect(result.current.showData).toEqual({
        watchlist: false,
        watched: false,
        rating: null,
      })
      expect(result.current.isLoading).toBe(false)
    })
  })

  describe('Fetching Show Status', () => {
    it('should fetch show status when userId is available', async () => {
      const mockResponse = {
        watchlist: true,
        watched: false,
        rating: 8,
      }

      ;(useSession as jest.Mock).mockReturnValue({ userId: 'user123' })
      ;(fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: async () => mockResponse,
      })

      const { result } = renderHook(() => useShowActions(mockShowParams))

      await waitFor(() => {
        expect(fetch).toHaveBeenCalledWith('/api/shows/123/status?userId=user123')
        expect(result.current.showData).toEqual(mockResponse)
      })
    })

    it('should handle fetch error gracefully', async () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation()
      ;(useSession as jest.Mock).mockReturnValue({ userId: 'user123' })
      ;(fetch as jest.Mock).mockRejectedValue(new Error('Network error'))

      renderHook(() => useShowActions(mockShowParams))

      await waitFor(() => {
        expect(consoleSpy).toHaveBeenCalledWith(
          'Failed to fetch show status:',
          expect.any(Error)
        )
      })

      consoleSpy.mockRestore()
    })
  })

  describe('Toggle Watchlist', () => {
    it('should toggle watchlist status', async () => {
      (useSession as jest.Mock).mockReturnValue({ userId: 'user123' })
      ;(fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: async () => ({ watchlist: false, watched: false, rating: null }),
      })

      const { result } = renderHook(() => useShowActions(mockShowParams))

      ;(fetch as jest.Mock).mockResolvedValue({ ok: true })

      await act(async () => {
        await result.current.toggleWatchlist()
      })

      expect(fetch).toHaveBeenCalledWith('/api/shows/watchlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: 'user123',
          tmdbId: 123,
          mediaType: 'movie',
          title: 'Test Movie',
          posterPath: '/poster.jpg',
          releaseDate: '2024-01-01',
          overview: 'Test overview',
          watchlist: true,
        }),
      })

      expect(result.current.showData.watchlist).toBe(true)
    })

    it('should not toggle watchlist without userId', async () => {
      (useSession as jest.Mock).mockReturnValue({ userId: null })

      const { result } = renderHook(() => useShowActions(mockShowParams))

      await act(async () => {
        await result.current.toggleWatchlist()
      })

      expect(fetch).not.toHaveBeenCalledWith(
        '/api/shows/watchlist',
        expect.any(Object)
      )
    })

    it('should handle watchlist toggle error', async () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation()
      ;(useSession as jest.Mock).mockReturnValue({ userId: 'user123' })
      ;(fetch as jest.Mock)
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({ watchlist: false, watched: false, rating: null }),
        })
        .mockRejectedValueOnce(new Error('Network error'))

      const { result } = renderHook(() => useShowActions(mockShowParams))

      await act(async () => {
        await result.current.toggleWatchlist()
      })

      expect(consoleSpy).toHaveBeenCalledWith(
        'Failed to update watchlist:',
        expect.any(Error)
      )

      consoleSpy.mockRestore()
    })
  })

  describe('Toggle Watched', () => {
    it('should toggle watched status', async () => {
      (useSession as jest.Mock).mockReturnValue({ userId: 'user123' })
      ;(fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: async () => ({ watchlist: false, watched: false, rating: null }),
      })

      const { result } = renderHook(() => useShowActions(mockShowParams))

      ;(fetch as jest.Mock).mockResolvedValue({ ok: true })

      await act(async () => {
        await result.current.toggleWatched()
      })

      expect(fetch).toHaveBeenCalledWith('/api/shows/watched', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: 'user123',
          tmdbId: 123,
          mediaType: 'movie',
          title: 'Test Movie',
          posterPath: '/poster.jpg',
          releaseDate: '2024-01-01',
          overview: 'Test overview',
          watched: true,
        }),
      })

      expect(result.current.showData.watched).toBe(true)
    })
  })

  describe('Set Rating', () => {
    it('should set rating', async () => {
      (useSession as jest.Mock).mockReturnValue({ userId: 'user123' })
      ;(fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: async () => ({ watchlist: false, watched: false, rating: null }),
      })

      const { result } = renderHook(() => useShowActions(mockShowParams))

      ;(fetch as jest.Mock).mockResolvedValue({ ok: true })

      await act(async () => {
        await result.current.setRating(8)
      })

      expect(fetch).toHaveBeenCalledWith('/api/shows/rating', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: 'user123',
          tmdbId: 123,
          mediaType: 'movie',
          title: 'Test Movie',
          posterPath: '/poster.jpg',
          releaseDate: '2024-01-01',
          overview: 'Test overview',
          rating: 8,
        }),
      })

      expect(result.current.showData.rating).toBe(8)
    })

    it('should clear rating when same rating is selected', async () => {
      (useSession as jest.Mock).mockReturnValue({ userId: 'user123' })
      ;(fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: async () => ({ watchlist: false, watched: false, rating: 8 }),
      })

      const { result } = renderHook(() => useShowActions(mockShowParams))

      await waitFor(() => {
        expect(result.current.showData.rating).toBe(8)
      })

      ;(fetch as jest.Mock).mockResolvedValue({ ok: true })

      await act(async () => {
        await result.current.setRating(8)
      })

      expect(fetch).toHaveBeenCalledWith('/api/shows/rating', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: 'user123',
          tmdbId: 123,
          mediaType: 'movie',
          title: 'Test Movie',
          posterPath: '/poster.jpg',
          releaseDate: '2024-01-01',
          overview: 'Test overview',
          rating: null,
        }),
      })

      expect(result.current.showData.rating).toBe(null)
    })
  })

  describe('Loading State', () => {
    it('should set loading state during operations', async () => {
      (useSession as jest.Mock).mockReturnValue({ userId: 'user123' })
      ;(fetch as jest.Mock).mockImplementation(
        () => new Promise((resolve) => setTimeout(() => resolve({ ok: true }), 100))
      )

      const { result } = renderHook(() => useShowActions(mockShowParams))

      expect(result.current.isLoading).toBe(false)

      act(() => {
        result.current.toggleWatchlist()
      })

      expect(result.current.isLoading).toBe(true)

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false)
      })
    })
  })
})