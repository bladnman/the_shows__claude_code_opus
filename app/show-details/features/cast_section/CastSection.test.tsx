import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import CastSection from './CastSection'

global.fetch = jest.fn()

jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => {
    // eslint-disable-next-line jsx-a11y/alt-text
    return <img {...props} />
  },
}))

describe('CastSection', () => {
  const mockCastData = [
    {
      id: 1,
      name: 'Actor One',
      character: 'Character One',
      profile_path: '/actor1.jpg',
      order: 0,
    },
    {
      id: 2,
      name: 'Actor Two',
      character: 'Character Two',
      profile_path: '/actor2.jpg',
      order: 1,
    },
    {
      id: 3,
      name: 'Actor Three',
      character: 'Character Three',
      profile_path: null,
      order: 2,
    },
  ]

  beforeEach(() => {
    jest.clearAllMocks()
    ;(fetch as jest.Mock).mockClear()
  })

  describe('Movie Cast', () => {
    it('should fetch and display movie cast', async () => {
      (fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: async () => ({ cast: mockCastData }),
      })

      render(<CastSection showId="123" type="movie" />)

      await waitFor(() => {
        expect(fetch).toHaveBeenCalledWith(
          expect.stringContaining('https://api.themoviedb.org/3/movie/123/credits')
        )
        expect(screen.getByText('Cast')).toBeInTheDocument()
        expect(screen.getByText('Actor One')).toBeInTheDocument()
        expect(screen.getByText('Character One')).toBeInTheDocument()
        expect(screen.getByText('Actor Two')).toBeInTheDocument()
      })
    })
  })

  describe('TV Show Cast', () => {
    it('should fetch and display TV show cast', async () => {
      (fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: async () => ({ cast: mockCastData }),
      })

      render(<CastSection showId="456" type="tv" />)

      await waitFor(() => {
        expect(fetch).toHaveBeenCalledWith(
          expect.stringContaining('https://api.themoviedb.org/3/tv/456/credits')
        )
        expect(screen.getByText('Cast')).toBeInTheDocument()
      })
    })
  })

  describe('Cast Images', () => {
    it('should display cast member images when available', async () => {
      (fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: async () => ({ cast: mockCastData }),
      })

      render(<CastSection showId="123" type="movie" />)

      await waitFor(() => {
        const actor1Image = screen.getByAltText('Actor One')
        expect(actor1Image).toHaveAttribute(
          'src',
          'https://image.tmdb.org/t/p/w200/actor1.jpg'
        )
      })
    })

    it('should display placeholder for cast without images', async () => {
      (fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: async () => ({ cast: mockCastData }),
      })

      render(<CastSection showId="123" type="movie" />)

      await waitFor(() => {
        expect(screen.getByText('Actor Three')).toBeInTheDocument()
        // Actor Three has no profile_path, should show placeholder
        expect(screen.queryByAltText('Actor Three')).not.toBeInTheDocument()
      })
    })
  })

  describe('Loading and Error States', () => {
    it('should not display anything when loading', () => {
      (fetch as jest.Mock).mockImplementation(
        () => new Promise(() => {}) // Never resolves
      )

      const { container } = render(<CastSection showId="123" type="movie" />)
      expect(container.firstChild).toBeNull()
    })

    it('should handle fetch errors gracefully', async () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation()
      ;(fetch as jest.Mock).mockRejectedValue(new Error('Network error'))

      render(<CastSection showId="123" type="movie" />)

      await waitFor(() => {
        expect(consoleSpy).toHaveBeenCalledWith(
          'Error fetching cast:',
          expect.any(Error)
        )
      })

      consoleSpy.mockRestore()
    })

    it('should not display anything when no cast data', async () => {
      (fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: async () => ({ cast: [] }),
      })

      const { container } = render(<CastSection showId="123" type="movie" />)

      await waitFor(() => {
        expect(container.firstChild).toBeNull()
      })
    })
  })

  describe('Cast Limit', () => {
    it('should limit cast members displayed', async () => {
      const largeCast = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        name: `Actor ${i}`,
        character: `Character ${i}`,
        profile_path: `/actor${i}.jpg`,
        order: i,
      }))

      ;(fetch as jest.Mock).mockResolvedValue({
        ok: true,
        json: async () => ({ cast: largeCast }),
      })

      render(<CastSection showId="123" type="movie" />)

      await waitFor(() => {
        // Should only show first 12 cast members
        expect(screen.getByText('Actor 0')).toBeInTheDocument()
        expect(screen.getByText('Actor 11')).toBeInTheDocument()
        expect(screen.queryByText('Actor 12')).not.toBeInTheDocument()
      })
    })
  })
})