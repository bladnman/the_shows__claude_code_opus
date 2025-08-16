import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import ShowDetailsPage from './page'
import { useShowDetails } from './hooks/use_show_details'
import { transformShowData } from './utils/transform_show_data'

jest.mock('./hooks/use_show_details')
jest.mock('./utils/transform_show_data')

jest.mock('../../features/header_area/HeaderArea', () => ({
  __esModule: true,
  default: ({ show }: any) => <div data-testid="header-area">{show.title}</div>,
}))

jest.mock('../../features/info_production/InfoProduction', () => ({
  __esModule: true,
  default: () => <div data-testid="info-production">Info Production</div>,
}))

jest.mock('../../features/show_actions/ShowActions', () => ({
  __esModule: true,
  default: ({ title }: any) => <div data-testid="show-actions">{title} Actions</div>,
}))

jest.mock('../../features/seasons_section/SeasonsSection', () => ({
  __esModule: true,
  default: () => <div data-testid="seasons-section">Seasons</div>,
}))

jest.mock('../../features/cast_section/CastSection', () => ({
  __esModule: true,
  default: () => <div data-testid="cast-section">Cast</div>,
}))

jest.mock('../../features/where_to_watch/WhereToWatch', () => ({
  __esModule: true,
  default: () => <div data-testid="where-to-watch">Where to Watch</div>,
}))

jest.mock('../../features/recommended_shows/RecommendedShows', () => ({
  __esModule: true,
  default: () => <div data-testid="recommended-shows">Recommended</div>,
}))

jest.mock('../../features/similar_shows/SimilarShows', () => ({
  __esModule: true,
  default: () => <div data-testid="similar-shows">Similar</div>,
}))

describe('ShowDetailsPage', () => {
  const mockMovieShow = {
    id: 123,
    title: 'Test Movie',
    name: null,
    overview: 'A great test movie',
    vote_average: 8.5,
    poster_path: '/poster.jpg',
    backdrop_path: '/backdrop.jpg',
    release_date: '2024-01-01',
    first_air_date: null,
    genres: [{ id: 1, name: 'Action' }],
    runtime: 120,
    status: 'Released',
  }

  const mockTVShow = {
    id: 456,
    title: null,
    name: 'Test TV Show',
    overview: 'A great test TV show',
    vote_average: 7.5,
    poster_path: '/tv_poster.jpg',
    backdrop_path: '/tv_backdrop.jpg',
    release_date: null,
    first_air_date: '2024-02-01',
    genres: [{ id: 2, name: 'Drama' }],
    number_of_seasons: 3,
    status: 'Returning Series',
  }

  const mockTransformedMovie = {
    ...mockMovieShow,
    type: 'movie' as const,
    id: '123',
    title: 'Test Movie',
    critics_score: 85,
  }

  const mockTransformedTV = {
    ...mockTVShow,
    type: 'tv' as const,
    id: '456',
    title: 'Test TV Show',
    critics_score: 75,
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('Movie Page', () => {
    it('should render all movie components correctly', async () => {
      (useShowDetails as jest.Mock).mockResolvedValue({
        show: mockMovieShow,
        showId: 123,
        type: 'movie',
      })
      ;(transformShowData as jest.Mock).mockReturnValue(mockTransformedMovie)

      const params = Promise.resolve({ type: 'movie' as const, id: '123' })
      render(await ShowDetailsPage({ params }))

      await waitFor(() => {
        expect(screen.getByTestId('header-area')).toHaveTextContent('Test Movie')
        expect(screen.getByTestId('show-actions')).toHaveTextContent('Test Movie Actions')
        expect(screen.getByTestId('info-production')).toBeInTheDocument()
        expect(screen.getByTestId('cast-section')).toBeInTheDocument()
        expect(screen.getByTestId('where-to-watch')).toBeInTheDocument()
        expect(screen.getByTestId('recommended-shows')).toBeInTheDocument()
        expect(screen.getByTestId('similar-shows')).toBeInTheDocument()
      })
    })

    it('should not render seasons section for movies', async () => {
      (useShowDetails as jest.Mock).mockResolvedValue({
        show: mockMovieShow,
        showId: 123,
        type: 'movie',
      })
      ;(transformShowData as jest.Mock).mockReturnValue(mockTransformedMovie)

      const params = Promise.resolve({ type: 'movie' as const, id: '123' })
      render(await ShowDetailsPage({ params }))

      await waitFor(() => {
        expect(screen.queryByTestId('seasons-section')).not.toBeInTheDocument()
      })
    })

    it('should call useShowDetails with correct params for movie', async () => {
      (useShowDetails as jest.Mock).mockResolvedValue({
        show: mockMovieShow,
        showId: 123,
        type: 'movie',
      })
      ;(transformShowData as jest.Mock).mockReturnValue(mockTransformedMovie)

      const params = Promise.resolve({ type: 'movie' as const, id: '123' })
      render(await ShowDetailsPage({ params }))

      await waitFor(() => {
        expect(useShowDetails).toHaveBeenCalledWith('movie', '123')
      })
    })
  })

  describe('TV Show Page', () => {
    it('should render all TV show components including seasons', async () => {
      (useShowDetails as jest.Mock).mockResolvedValue({
        show: mockTVShow,
        showId: 456,
        type: 'tv',
      })
      ;(transformShowData as jest.Mock).mockReturnValue(mockTransformedTV)

      const params = Promise.resolve({ type: 'tv' as const, id: '456' })
      render(await ShowDetailsPage({ params }))

      await waitFor(() => {
        expect(screen.getByTestId('header-area')).toHaveTextContent('Test TV Show')
        expect(screen.getByTestId('show-actions')).toHaveTextContent('Test TV Show Actions')
        expect(screen.getByTestId('info-production')).toBeInTheDocument()
        expect(screen.getByTestId('seasons-section')).toBeInTheDocument()
        expect(screen.getByTestId('cast-section')).toBeInTheDocument()
        expect(screen.getByTestId('where-to-watch')).toBeInTheDocument()
        expect(screen.getByTestId('recommended-shows')).toBeInTheDocument()
        expect(screen.getByTestId('similar-shows')).toBeInTheDocument()
      })
    })

    it('should call useShowDetails with correct params for TV show', async () => {
      (useShowDetails as jest.Mock).mockResolvedValue({
        show: mockTVShow,
        showId: 456,
        type: 'tv',
      })
      ;(transformShowData as jest.Mock).mockReturnValue(mockTransformedTV)

      const params = Promise.resolve({ type: 'tv' as const, id: '456' })
      render(await ShowDetailsPage({ params }))

      await waitFor(() => {
        expect(useShowDetails).toHaveBeenCalledWith('tv', '456')
      })
    })
  })

  describe('Data Transformation', () => {
    it('should transform show data correctly', async () => {
      (useShowDetails as jest.Mock).mockResolvedValue({
        show: mockMovieShow,
        showId: 123,
        type: 'movie',
      })
      ;(transformShowData as jest.Mock).mockReturnValue(mockTransformedMovie)

      const params = Promise.resolve({ type: 'movie' as const, id: '123' })
      render(await ShowDetailsPage({ params }))

      await waitFor(() => {
        expect(transformShowData).toHaveBeenCalledWith(mockMovieShow, 'movie', 123)
      })
    })

    it('should handle null values in show data', async () => {
      const showWithNulls = {
        ...mockMovieShow,
        poster_path: null,
        release_date: null,
        overview: null,
      }

      ;(useShowDetails as jest.Mock).mockResolvedValue({
        show: showWithNulls,
        showId: 123,
        type: 'movie',
      })
      ;(transformShowData as jest.Mock).mockReturnValue({
        ...mockTransformedMovie,
        poster_path: null,
        release_date: null,
        overview: null,
      })

      const params = Promise.resolve({ type: 'movie' as const, id: '123' })
      render(await ShowDetailsPage({ params }))

      await waitFor(() => {
        expect(screen.getByTestId('show-actions')).toBeInTheDocument()
      })
    })
  })

  describe('Layout and Styling', () => {
    it('should apply correct container classes', async () => {
      (useShowDetails as jest.Mock).mockResolvedValue({
        show: mockMovieShow,
        showId: 123,
        type: 'movie',
      })
      ;(transformShowData as jest.Mock).mockReturnValue(mockTransformedMovie)

      const params = Promise.resolve({ type: 'movie' as const, id: '123' })
      const { container } = render(await ShowDetailsPage({ params }))

      await waitFor(() => {
        const mainDiv = container.firstChild
        expect(mainDiv).toHaveClass('min-h-screen', 'bg-background')
        
        const contentContainer = container.querySelector('.container')
        expect(contentContainer).toHaveClass('mx-auto', 'px-4', 'py-8', 'space-y-12')
      })
    })
  })
})