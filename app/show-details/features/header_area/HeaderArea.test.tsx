import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import HeaderArea from './HeaderArea'
import { openTrailer } from './utils/handle_trailer'

jest.mock('./utils/handle_trailer', () => ({
  openTrailer: jest.fn(),
}))

jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => {
    // eslint-disable-next-line jsx-a11y/alt-text
    return <img {...props} />
  },
}))

describe('HeaderArea', () => {
  const mockShow = {
    id: '123',
    title: 'Test Movie',
    backdrop_path: '/backdrop.jpg',
    overview: 'This is a test movie overview that provides details about the plot.',
    vote_average: 8.5,
    critics_score: 85,
    trailer_key: 'abc123',
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('Rendering', () => {
    it('should render the movie title', () => {
      render(<HeaderArea show={mockShow} />)
      expect(screen.getByText('Test Movie')).toBeInTheDocument()
    })

    it('should render the backdrop image when available', () => {
      render(<HeaderArea show={mockShow} />)
      const image = screen.getByAltText('Test Movie')
      expect(image).toHaveAttribute(
        'src',
        'https://image.tmdb.org/t/p/original/backdrop.jpg'
      )
    })

    it('should not render backdrop image when not available', () => {
      const showWithoutBackdrop = { ...mockShow, backdrop_path: null }
      render(<HeaderArea show={showWithoutBackdrop} />)
      expect(screen.queryByAltText('Test Movie')).not.toBeInTheDocument()
    })

    it('should render the overview when available', () => {
      render(<HeaderArea show={mockShow} />)
      expect(
        screen.getByText('This is a test movie overview that provides details about the plot.')
      ).toBeInTheDocument()
    })

    it('should not render overview when not available', () => {
      const showWithoutOverview = { ...mockShow, overview: null }
      render(<HeaderArea show={showWithoutOverview} />)
      expect(
        screen.queryByText('This is a test movie overview that provides details about the plot.')
      ).not.toBeInTheDocument()
    })

    it('should render Watch Trailer button when trailer_key exists', () => {
      render(<HeaderArea show={mockShow} />)
      expect(screen.getByText('Watch Trailer')).toBeInTheDocument()
    })

    it('should not render Watch Trailer button when no trailer_key', () => {
      const showWithoutTrailer = { ...mockShow, trailer_key: null }
      render(<HeaderArea show={showWithoutTrailer} />)
      expect(screen.queryByText('Watch Trailer')).not.toBeInTheDocument()
    })
  })

  describe('Interactions', () => {
    it('should call openTrailer when Watch Trailer button is clicked', () => {
      render(<HeaderArea show={mockShow} />)
      
      const trailerButton = screen.getByText('Watch Trailer')
      fireEvent.click(trailerButton)
      
      expect(openTrailer).toHaveBeenCalledTimes(1)
      expect(openTrailer).toHaveBeenCalledWith('abc123')
    })

    it('should handle undefined trailer_key gracefully', () => {
      const showWithUndefinedTrailer = { ...mockShow, trailer_key: undefined }
      render(<HeaderArea show={showWithUndefinedTrailer} />)
      
      expect(screen.queryByText('Watch Trailer')).not.toBeInTheDocument()
    })
  })

  describe('Styling', () => {
    it('should apply correct CSS classes for responsive design', () => {
      render(<HeaderArea show={mockShow} />)
      
      const title = screen.getByText('Test Movie')
      expect(title).toHaveClass('text-4xl', 'md:text-6xl', 'font-bold', 'text-white')
      
      const overview = screen.getByText(mockShow.overview)
      expect(overview).toHaveClass('text-lg', 'md:text-xl', 'text-gray-200', 'max-w-3xl')
    })

    it('should apply gradient overlay', () => {
      const { container } = render(<HeaderArea show={mockShow} />)
      const gradient = container.querySelector('.bg-gradient-to-t')
      expect(gradient).toBeInTheDocument()
    })

    it('should apply hover effect on trailer button', () => {
      render(<HeaderArea show={mockShow} />)
      
      const trailerButton = screen.getByText('Watch Trailer')
      expect(trailerButton.parentElement).toHaveClass('hover:bg-accent/90')
    })
  })

  describe('Edge Cases', () => {
    it('should handle empty show object gracefully', () => {
      const emptyShow = {
        id: '123',
        title: 'Minimal Movie',
      }
      
      render(<HeaderArea show={emptyShow} />)
      expect(screen.getByText('Minimal Movie')).toBeInTheDocument()
      expect(screen.queryByText('Watch Trailer')).not.toBeInTheDocument()
    })

    it('should handle very long overview text with line clamping', () => {
      const longOverview = 'Lorem ipsum '.repeat(100)
      const showWithLongOverview = { ...mockShow, overview: longOverview }
      
      render(<HeaderArea show={showWithLongOverview} />)
      const overview = screen.getByText(longOverview)
      expect(overview).toHaveClass('line-clamp-3')
    })
  })
})