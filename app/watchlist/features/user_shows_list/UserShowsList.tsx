'use client'

import { useEffect, useState } from 'react'
import { useSession } from '@/components/providers/SessionProvider'
import ShowGrid from '@/components/shows/ShowGrid'
import { Show } from '@/lib/api/tmdb_client'

interface UserShowsListProps {
  filter: 'watchlist' | 'watched' | 'rated'
}

export default function UserShowsList({ filter }: UserShowsListProps) {
  const { userId } = useSession()
  const [shows, setShows] = useState<Show[]>([])
  const [isLoading, setIsLoading] = useState(true)
  
  useEffect(() => {
    if (userId) {
      fetchShows()
    }
  }, [userId, filter])
  
  async function fetchShows() {
    try {
      const response = await fetch(`/api/user/shows?userId=${userId}&filter=${filter}`)
      if (response.ok) {
        const data = await response.json()
        setShows(data.shows)
      }
    } catch (error) {
      console.error('Failed to fetch shows:', error)
    } finally {
      setIsLoading(false)
    }
  }
  
  if (!userId) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    )
  }
  
  if (isLoading) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">Loading your shows...</p>
      </div>
    )
  }
  
  if (shows.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">
          {filter === 'watchlist' && 'Your watchlist is empty'}
          {filter === 'watched' && 'You haven\'t marked any shows as watched'}
          {filter === 'rated' && 'You haven\'t rated any shows'}
        </p>
      </div>
    )
  }
  
  return <ShowGrid shows={shows} />
}