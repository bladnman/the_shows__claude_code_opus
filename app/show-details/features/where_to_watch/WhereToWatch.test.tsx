import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import WhereToWatch from './WhereToWatch'

global.fetch = jest.fn()

jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => {
    // eslint-disable-next-line jsx-a11y/alt-text
    return <img {...props} />
  },
}))

describe('WhereToWatch', () => {
  const mockProviders = {
    results: {
      US: {
        flatrate: [
          {
            provider_id: 1,
            provider_name: 'Netflix',
            logo_path: '/netflix.jpg',
          },
          {
            provider_id: 2,
            provider_name: 'Hulu',
            logo_path: '/hulu.jpg',
          },
        ],
        rent: [
          {
            provider_id: 3,
            provider_name: 'Amazon Video',
            logo_path: '/amazon.jpg',
          },
        ],
        buy: [
          {
            provider_id: 4,
            provider_name: 'Apple TV',
            logo_path: '/apple.jpg',
          },
        ],
      },
    },
  }

  beforeEach(() => {
    jest.clearAllMocks()
    ;(fetch as jest.Mock).mockClear()
  })

  describe('Data Fetching', () => {
    it('should fetch providers for movies', async () => {
      (fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: async () => mockProviders,
      })

      render(<WhereToWatch showId="123" type="movie" />)

      await waitFor(() => {
        expect(fetch).toHaveBeenCalledWith(
          expect.stringContaining('https://api.themoviedb.org/3/movie/123/watch/providers')
        )
      })
    })

    it('should fetch providers for TV shows', async () => {
      (fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: async () => mockProviders,
      })

      render(<WhereToWatch showId="456" type="tv" />)

      await waitFor(() => {
        expect(fetch).toHaveBeenCalledWith(
          expect.stringContaining('https://api.themoviedb.org/3/tv/456/watch/providers')
        )
      })
    })

    it('should handle fetch errors gracefully', async () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation()
      ;(fetch as jest.Mock).mockRejectedValue(new Error('Network error'))

      render(<WhereToWatch showId="123" type="movie" />)

      await waitFor(() => {
        expect(consoleSpy).toHaveBeenCalledWith(
          'Error fetching providers:',
          expect.any(Error)
        )
      })

      consoleSpy.mockRestore()
    })

    it('should handle non-ok responses', async () => {
      (fetch as jest.Mock).mockResolvedValue({
        ok: false,
        status: 404,
      })

      const { container } = render(<WhereToWatch showId="123" type="movie" />)

      await waitFor(() => {
        expect(container.firstChild).toBeNull()
      })
    })
  })

  describe('Rendering Providers', () => {
    it('should render streaming providers', async () => {
      (fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: async () => mockProviders,
      })

      render(<WhereToWatch showId="123" type="movie" />)

      await waitFor(() => {
        expect(screen.getByText('Where to Watch')).toBeInTheDocument()
        expect(screen.getByText('Stream')).toBeInTheDocument()
        expect(screen.getByAltText('Netflix')).toBeInTheDocument()
        expect(screen.getByAltText('Hulu')).toBeInTheDocument()
      })
    })

    it('should render rent providers', async () => {
      (fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: async () => mockProviders,
      })

      render(<WhereToWatch showId="123" type="movie" />)

      await waitFor(() => {
        expect(screen.getByText('Rent')).toBeInTheDocument()
        expect(screen.getByAltText('Amazon Video')).toBeInTheDocument()
      })
    })

    it('should render buy providers', async () => {
      (fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: async () => mockProviders,
      })

      render(<WhereToWatch showId="123" type="movie" />)

      await waitFor(() => {
        expect(screen.getByText('Buy')).toBeInTheDocument()
        expect(screen.getByAltText('Apple TV')).toBeInTheDocument()
      })
    })

    it('should not render when no providers available', async () => {
      (fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: async () => ({ results: {} }),
      })

      const { container } = render(<WhereToWatch showId="123" type="movie" />)

      await waitFor(() => {
        expect(container.firstChild).toBeNull()
      })
    })

    it('should not render while loading', () => {
      (fetch as jest.Mock).mockImplementation(
        () => new Promise(() => {}) // Never resolves
      )

      const { container } = render(<WhereToWatch showId="123" type="movie" />)
      expect(container.firstChild).toBeNull()
    })
  })

  describe('Provider Images', () => {
    it('should render provider logos with correct URLs', async () => {
      (fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: async () => mockProviders,
      })

      render(<WhereToWatch showId="123" type="movie" />)

      await waitFor(() => {
        const netflixLogo = screen.getByAltText('Netflix')
        expect(netflixLogo).toHaveAttribute(
          'src',
          'https://image.tmdb.org/t/p/w92/netflix.jpg'
        )
      })
    })

    it('should handle providers without logos', async () => {
      const providersWithoutLogos = {
        results: {
          US: {
            flatrate: [
              {
                provider_id: 1,
                provider_name: 'Netflix',
                // No logo_path
              },
            ],
          },
        },
      }

      ;(fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: async () => providersWithoutLogos,
      })

      render(<WhereToWatch showId="123" type="movie" />)

      await waitFor(() => {
        expect(screen.getByText('Where to Watch')).toBeInTheDocument()
        // Provider should still be rendered even without logo
        expect(screen.queryByAltText('Netflix')).not.toBeInTheDocument()
      })
    })
  })

  describe('Non-US Regions', () => {
    it('should handle non-US regions (empty results)', async () => {
      const nonUSProviders = {
        results: {
          GB: {
            flatrate: [{ provider_id: 1, provider_name: 'BBC iPlayer' }],
          },
          // No US key
        },
      }

      ;(fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: async () => nonUSProviders,
      })

      const { container } = render(<WhereToWatch showId="123" type="movie" />)

      await waitFor(() => {
        expect(container.firstChild).toBeNull()
      })
    })
  })
})