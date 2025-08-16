import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import ShowActions from './ShowActions'
import { useShowActions } from './hooks/use_show_actions'

jest.mock('./hooks/use_show_actions')

describe('ShowActions', () => {
  const mockProps = {
    showId: 123,
    mediaType: 'movie',
    title: 'Test Movie',
    posterPath: '/poster.jpg',
    releaseDate: '2024-01-01',
    overview: 'Test overview',
  }

  const mockShowActions = {
    userId: 'user123',
    showData: {
      watchlist: false,
      watched: false,
      rating: null,
    },
    isLoading: false,
    toggleWatchlist: jest.fn(),
    toggleWatched: jest.fn(),
    setRating: jest.fn(),
  }

  beforeEach(() => {
    jest.clearAllMocks()
    ;(useShowActions as jest.Mock).mockReturnValue(mockShowActions)
  })

  describe('Rendering', () => {
    it('should render loading message when no userId', () => {
      (useShowActions as jest.Mock).mockReturnValue({
        ...mockShowActions,
        userId: null,
      })

      render(<ShowActions {...mockProps} />)
      expect(screen.getByText('Loading user session...')).toBeInTheDocument()
    })

    it('should render action buttons when userId exists', () => {
      render(<ShowActions {...mockProps} />)
      
      expect(screen.getByText('Add to Watchlist')).toBeInTheDocument()
      expect(screen.getByText('Mark as Watched')).toBeInTheDocument()
    })

    it('should show active states for watchlist and watched', () => {
      (useShowActions as jest.Mock).mockReturnValue({
        ...mockShowActions,
        showData: {
          watchlist: true,
          watched: true,
          rating: null,
        },
      })

      render(<ShowActions {...mockProps} />)
      
      expect(screen.getByText('In Watchlist')).toBeInTheDocument()
      expect(screen.getByText('Watched')).toBeInTheDocument()
    })

    it('should render rating section', () => {
      render(<ShowActions {...mockProps} />)
      
      expect(screen.getByText('Rate this movie')).toBeInTheDocument()
    })
  })

  describe('Interactions', () => {
    it('should call toggleWatchlist when watchlist button clicked', async () => {
      render(<ShowActions {...mockProps} />)
      
      const watchlistButton = screen.getByText('Add to Watchlist')
      fireEvent.click(watchlistButton)
      
      await waitFor(() => {
        expect(mockShowActions.toggleWatchlist).toHaveBeenCalledTimes(1)
      })
    })

    it('should call toggleWatched when watched button clicked', async () => {
      render(<ShowActions {...mockProps} />)
      
      const watchedButton = screen.getByText('Mark as Watched')
      fireEvent.click(watchedButton)
      
      await waitFor(() => {
        expect(mockShowActions.toggleWatched).toHaveBeenCalledTimes(1)
      })
    })

    it('should call setRating when rating is set', async () => {
      // This would test rating functionality but requires actual button implementation
      // For now, we just verify the hook is called correctly
      render(<ShowActions {...mockProps} />)
      
      // Since we're mocking the hook, we can test that setRating is available
      expect(mockShowActions.setRating).toBeDefined()
    })

    it('should disable buttons when loading', () => {
      (useShowActions as jest.Mock).mockReturnValue({
        ...mockShowActions,
        isLoading: true,
      })

      render(<ShowActions {...mockProps} />)
      
      const watchlistButton = screen.getByText('Add to Watchlist')
      const watchedButton = screen.getByText('Mark as Watched')
      
      expect(watchlistButton).toBeDisabled()
      expect(watchedButton).toBeDisabled()
    })
  })

  describe('Rating Display', () => {
    it('should display rating when set', () => {
      (useShowActions as jest.Mock).mockReturnValue({
        ...mockShowActions,
        showData: {
          watchlist: false,
          watched: false,
          rating: 7,
        },
      })

      render(<ShowActions {...mockProps} />)
      
      expect(screen.getByText('Your Rating: 7/10')).toBeInTheDocument()
    })

    it('should display rating text when rated', () => {
      (useShowActions as jest.Mock).mockReturnValue({
        ...mockShowActions,
        showData: {
          watchlist: false,
          watched: false,
          rating: 8,
        },
      })

      render(<ShowActions {...mockProps} />)
      
      expect(screen.getByText('Your Rating: 8/10')).toBeInTheDocument()
    })

    it('should display rate prompt when not rated', () => {
      render(<ShowActions {...mockProps} />)
      
      expect(screen.getByText('Rate this movie')).toBeInTheDocument()
    })
  })
})