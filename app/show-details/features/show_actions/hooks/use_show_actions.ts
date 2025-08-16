import { useState, useEffect } from 'react'
import { useSession } from '@/components/providers/SessionProvider'

interface ShowData {
  watchlist: boolean
  watched: boolean
  rating: number | null
}

interface ShowActionsParams {
  showId: number
  mediaType: string
  title: string
  posterPath: string | null
  releaseDate: string | null
  overview: string | null
}

export function useShowActions({
  showId,
  mediaType,
  title,
  posterPath,
  releaseDate,
  overview
}: ShowActionsParams) {
  const { userId } = useSession()
  const [showData, setShowData] = useState<ShowData>({
    watchlist: false,
    watched: false,
    rating: null,
  })
  const [isLoading, setIsLoading] = useState(false)
  
  useEffect(() => {
    if (userId) {
      fetchShowStatus()
    }
  }, [userId, showId])
  
  async function fetchShowStatus() {
    try {
      const response = await fetch(`/api/shows/${showId}/status?userId=${userId}`)
      if (response.ok) {
        const data = await response.json()
        setShowData(data)
      }
    } catch (error) {
      console.error('Failed to fetch show status:', error)
    }
  }
  
  async function toggleWatchlist() {
    if (!userId) return
    setIsLoading(true)
    
    try {
      const response = await fetch('/api/shows/watchlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          tmdbId: showId,
          mediaType,
          title,
          posterPath,
          releaseDate,
          overview,
          watchlist: !showData.watchlist,
        }),
      })
      
      if (response.ok) {
        setShowData(prev => ({ ...prev, watchlist: !prev.watchlist }))
      }
    } catch (error) {
      console.error('Failed to update watchlist:', error)
    } finally {
      setIsLoading(false)
    }
  }
  
  async function toggleWatched() {
    if (!userId) return
    setIsLoading(true)
    
    try {
      const response = await fetch('/api/shows/watched', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          tmdbId: showId,
          mediaType,
          title,
          posterPath,
          releaseDate,
          overview,
          watched: !showData.watched,
        }),
      })
      
      if (response.ok) {
        setShowData(prev => ({ ...prev, watched: !prev.watched }))
      }
    } catch (error) {
      console.error('Failed to update watched:', error)
    } finally {
      setIsLoading(false)
    }
  }
  
  async function setRating(rating: number) {
    if (!userId) return
    setIsLoading(true)
    
    const newRating = showData.rating === rating ? null : rating
    
    try {
      const response = await fetch('/api/shows/rating', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          tmdbId: showId,
          mediaType,
          title,
          posterPath,
          releaseDate,
          overview,
          rating: newRating,
        }),
      })
      
      if (response.ok) {
        setShowData(prev => ({ ...prev, rating: newRating }))
      }
    } catch (error) {
      console.error('Failed to update rating:', error)
    } finally {
      setIsLoading(false)
    }
  }
  
  return {
    userId,
    showData,
    isLoading,
    toggleWatchlist,
    toggleWatched,
    setRating,
  }
}