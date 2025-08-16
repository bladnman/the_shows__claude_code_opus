import { transformShowData } from './transform_show_data'
import { ShowDetails } from '@/lib/api/tmdb_client'

describe('transformShowData', () => {
  const baseShowData: ShowDetails = {
    id: 123,
    backdrop_path: '/backdrop.jpg',
    poster_path: '/poster.jpg',
    vote_average: 7.5,
    vote_count: 1000,
    popularity: 85.5,
    overview: 'Test overview',
    release_date: '2024-01-01',
    runtime: 120,
    genres: [{ id: 1, name: 'Action' }],
    production_companies: [],
    production_countries: [],
    spoken_languages: [],
    status: 'Released',
    tagline: 'Test tagline',
    budget: 1000000,
    revenue: 5000000,
    homepage: 'https://example.com',
    imdb_id: 'tt123456',
    original_language: 'en',
    original_title: 'Original Title',
    adult: false,
    video: false,
    belongs_to_collection: null,
  }

  it('should transform movie data correctly with title', () => {
    const movieData = {
      ...baseShowData,
      title: 'Test Movie',
    }

    const result = transformShowData(movieData as ShowDetails, 'movie', 123)

    expect(result).toEqual({
      ...movieData,
      type: 'movie',
      id: '123',
      title: 'Test Movie',
      critics_score: 75,
    })
  })

  it('should transform TV show data correctly with name', () => {
    const tvData = {
      ...baseShowData,
      name: 'Test TV Show',
    }

    const result = transformShowData(tvData as ShowDetails, 'tv', 456)

    expect(result).toEqual({
      ...tvData,
      type: 'tv',
      id: '456',
      title: 'Test TV Show',
      critics_score: 75,
    })
  })

  it('should use "Untitled" when no title or name is provided', () => {
    const result = transformShowData(baseShowData, 'movie', 789)

    expect(result.title).toBe('Untitled')
  })

  it('should handle missing vote_average', () => {
    const dataWithoutVote = {
      ...baseShowData,
      vote_average: undefined,
    }

    const result = transformShowData(dataWithoutVote as ShowDetails, 'movie', 123)

    expect(result.critics_score).toBe(0)
  })

  it('should round critics score correctly', () => {
    const testCases = [
      { vote_average: 7.24, expected: 72 },
      { vote_average: 7.25, expected: 73 },
      { vote_average: 8.99, expected: 90 },
      { vote_average: 10, expected: 100 },
      { vote_average: 0, expected: 0 },
    ]

    testCases.forEach(({ vote_average, expected }) => {
      const data = { ...baseShowData, vote_average }
      const result = transformShowData(data as ShowDetails, 'movie', 123)
      expect(result.critics_score).toBe(expected)
    })
  })

  it('should prioritize title over name when both are present', () => {
    const data = {
      ...baseShowData,
      title: 'Movie Title',
      name: 'TV Show Name',
    }

    const result = transformShowData(data as ShowDetails, 'movie', 123)

    expect(result.title).toBe('Movie Title')
  })
})