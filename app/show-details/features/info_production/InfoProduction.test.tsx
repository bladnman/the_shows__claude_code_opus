import React from 'react'
import { render, screen } from '@testing-library/react'
import InfoProduction from './InfoProduction'

describe('InfoProduction', () => {
  const mockMovieShow = {
    type: 'movie' as const,
    id: '123',
    title: 'Test Movie',
    release_date: '2024-01-15',
    runtime: 148,
    genres: [
      { id: 1, name: 'Action' },
      { id: 2, name: 'Adventure' },
      { id: 3, name: 'Sci-Fi' },
    ],
    production_companies: [
      { id: 1, name: 'Studio A', logo_path: '/studio_a.png', origin_country: 'US' },
      { id: 2, name: 'Studio B', logo_path: null, origin_country: 'UK' },
    ],
    production_countries: [
      { iso_3166_1: 'US', name: 'United States' },
      { iso_3166_1: 'UK', name: 'United Kingdom' },
    ],
    status: 'Released',
    budget: 200000000,
    revenue: 850000000,
    vote_average: 8.5,
    vote_count: 5000,
    overview: 'This is a test movie overview.',
  }

  const mockTVShow = {
    type: 'tv' as const,
    id: '456',
    title: 'Test TV Show',
    first_air_date: '2023-03-20',
    last_air_date: '2024-05-15',
    number_of_seasons: 3,
    number_of_episodes: 30,
    episode_run_time: [45, 50],
    genres: [
      { id: 4, name: 'Drama' },
      { id: 5, name: 'Mystery' },
    ],
    production_companies: [
      { id: 3, name: 'TV Network', logo_path: '/network.png', origin_country: 'US' },
    ],
    production_countries: [
      { iso_3166_1: 'US', name: 'United States' },
    ],
    status: 'Returning Series',
    vote_average: 7.8,
    vote_count: 2500,
    overview: 'This is a test TV show overview.',
  }

  describe('Movie Information', () => {
    it('should display movie release date', () => {
      render(<InfoProduction show={mockMovieShow} />)
      expect(screen.getByText('Release Date')).toBeInTheDocument()
      expect(screen.getByText('January 15, 2024')).toBeInTheDocument()
    })

    it('should display movie runtime', () => {
      render(<InfoProduction show={mockMovieShow} />)
      expect(screen.getByText('Runtime')).toBeInTheDocument()
      expect(screen.getByText('2h 28m')).toBeInTheDocument()
    })

    it('should display movie genres', () => {
      render(<InfoProduction show={mockMovieShow} />)
      expect(screen.getByText('Genres')).toBeInTheDocument()
      expect(screen.getByText('Action, Adventure, Sci-Fi')).toBeInTheDocument()
    })

    it('should display movie status', () => {
      render(<InfoProduction show={mockMovieShow} />)
      expect(screen.getByText('Status')).toBeInTheDocument()
      expect(screen.getByText('Released')).toBeInTheDocument()
    })

    it('should display movie budget', () => {
      render(<InfoProduction show={mockMovieShow} />)
      expect(screen.getByText('Budget')).toBeInTheDocument()
      expect(screen.getByText('$200,000,000')).toBeInTheDocument()
    })

    it('should display movie revenue', () => {
      render(<InfoProduction show={mockMovieShow} />)
      expect(screen.getByText('Revenue')).toBeInTheDocument()
      expect(screen.getByText('$850,000,000')).toBeInTheDocument()
    })

    it('should display production companies', () => {
      render(<InfoProduction show={mockMovieShow} />)
      expect(screen.getByText('Production Companies')).toBeInTheDocument()
      expect(screen.getByText('Studio A, Studio B')).toBeInTheDocument()
    })

    it('should display production countries', () => {
      render(<InfoProduction show={mockMovieShow} />)
      expect(screen.getByText('Production Countries')).toBeInTheDocument()
      expect(screen.getByText('United States, United Kingdom')).toBeInTheDocument()
    })
  })

  describe('TV Show Information', () => {
    it('should display TV show air dates', () => {
      render(<InfoProduction show={mockTVShow} />)
      expect(screen.getByText('First Air Date')).toBeInTheDocument()
      expect(screen.getByText('March 20, 2023')).toBeInTheDocument()
      expect(screen.getByText('Last Air Date')).toBeInTheDocument()
      expect(screen.getByText('May 15, 2024')).toBeInTheDocument()
    })

    it('should display TV show seasons and episodes', () => {
      render(<InfoProduction show={mockTVShow} />)
      expect(screen.getByText('Seasons')).toBeInTheDocument()
      expect(screen.getByText('3')).toBeInTheDocument()
      expect(screen.getByText('Episodes')).toBeInTheDocument()
      expect(screen.getByText('30')).toBeInTheDocument()
    })

    it('should display TV show episode runtime', () => {
      render(<InfoProduction show={mockTVShow} />)
      expect(screen.getByText('Episode Runtime')).toBeInTheDocument()
      expect(screen.getByText('45-50 min')).toBeInTheDocument()
    })

    it('should not display budget/revenue for TV shows', () => {
      render(<InfoProduction show={mockTVShow} />)
      expect(screen.queryByText('Budget')).not.toBeInTheDocument()
      expect(screen.queryByText('Revenue')).not.toBeInTheDocument()
    })
  })

  describe('Edge Cases', () => {
    it('should handle missing release date', () => {
      const showWithoutDate = { ...mockMovieShow, release_date: null }
      render(<InfoProduction show={showWithoutDate} />)
      expect(screen.queryByText('Release Date')).not.toBeInTheDocument()
    })

    it('should handle missing runtime', () => {
      const showWithoutRuntime = { ...mockMovieShow, runtime: null }
      render(<InfoProduction show={showWithoutRuntime} />)
      expect(screen.queryByText('Runtime')).not.toBeInTheDocument()
    })

    it('should handle empty genres array', () => {
      const showWithoutGenres = { ...mockMovieShow, genres: [] }
      render(<InfoProduction show={showWithoutGenres} />)
      expect(screen.queryByText('Genres')).not.toBeInTheDocument()
    })

    it('should handle zero budget', () => {
      const showWithZeroBudget = { ...mockMovieShow, budget: 0 }
      render(<InfoProduction show={showWithZeroBudget} />)
      expect(screen.queryByText('Budget')).not.toBeInTheDocument()
    })

    it('should format runtime correctly for different durations', () => {
      const testCases = [
        { runtime: 60, expected: '1h 0m' },
        { runtime: 90, expected: '1h 30m' },
        { runtime: 125, expected: '2h 5m' },
        { runtime: 45, expected: '45m' },
      ]

      testCases.forEach(({ runtime, expected }) => {
        const { unmount } = render(<InfoProduction show={{ ...mockMovieShow, runtime }} />)
        expect(screen.getByText(expected)).toBeInTheDocument()
        unmount()
      })
    })

    it('should handle single episode runtime for TV shows', () => {
      const showWithSingleRuntime = { ...mockTVShow, episode_run_time: [60] }
      render(<InfoProduction show={showWithSingleRuntime} />)
      expect(screen.getByText('60 min')).toBeInTheDocument()
    })
  })
})