import { Show } from '@/lib/api/tmdb_client'
import ShowCard from './ShowCard'

interface ShowGridProps {
  shows: Show[]
}

export default function ShowGrid({ shows }: ShowGridProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
      {shows.map((show) => (
        <ShowCard key={`${show.media_type || 'show'}-${show.id}`} show={show} />
      ))}
    </div>
  )
}