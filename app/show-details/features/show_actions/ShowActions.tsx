'use client'

import { BookMarked, Check, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils/cn'
import { useShowActions } from './hooks/use_show_actions'

interface ShowActionsProps {
  showId: number
  mediaType: string
  title: string
  posterPath: string | null
  releaseDate: string | null
  overview: string | null
}

export default function ShowActions(props: ShowActionsProps) {
  const {
    userId,
    showData,
    isLoading,
    toggleWatchlist,
    toggleWatched,
    setRating,
  } = useShowActions(props)
  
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