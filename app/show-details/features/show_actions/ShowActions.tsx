'use client'

import { useState, useEffect } from 'react'
import { BookMarked, Check, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useSession } from '@/components/providers/SessionProvider'
import { cn } from '@/lib/utils/cn'

interface ShowActionsProps {
  showId: number
  mediaType: string
  title: string
  posterPath: string | null
  releaseDate: string | null
  overview: string | null
}

export default function ShowActions({ 
  showId, 
  mediaType, 
  title,
  posterPath,
  releaseDate,
  overview
}: ShowActionsProps) {
  const { userId } = useSession()
  const [showData, setShowData] = useState({
    watchlist: false,
    watched: false,
    rating: null as number | null,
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
  
  if (!userId) {
    return (
      <div className="p-4 bg-muted rounded-lg">
        <p className="text-sm text-muted-foreground">
          Loading user session...
        </p>
      </div>
    )
  }
  
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Button
          onClick={toggleWatchlist}
          disabled={isLoading}
          variant={showData.watchlist ? 'default' : 'outline'}
          className="flex-1"
        >
          <BookMarked className="h-4 w-4 mr-2" />
          {showData.watchlist ? 'In Watchlist' : 'Add to Watchlist'}
        </Button>
        
        <Button
          onClick={toggleWatched}
          disabled={isLoading}
          variant={showData.watched ? 'default' : 'outline'}
          className="flex-1"
        >
          <Check className="h-4 w-4 mr-2" />
          {showData.watched ? 'Watched' : 'Mark as Watched'}
        </Button>
      </div>
      
      <div>
        <p className="text-sm font-medium mb-2">Your Rating</p>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((value) => (
            <button
              key={value}
              onClick={() => setRating(value)}
              disabled={isLoading}
              className={cn(
                'p-1 transition-colors',
                showData.rating && value <= showData.rating
                  ? 'text-yellow-500'
                  : 'text-muted-foreground hover:text-yellow-500'
              )}
            >
              <Star 
                className={cn(
                  'h-5 w-5',
                  showData.rating && value <= showData.rating && 'fill-current'
                )}
              />
            </button>
          ))}
          {showData.rating && (
            <span className="ml-2 text-sm text-muted-foreground">
              {showData.rating}/10
            </span>
          )}
        </div>
      </div>
    </div>
  )
}