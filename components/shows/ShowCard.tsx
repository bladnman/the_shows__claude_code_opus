'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Star } from 'lucide-react'
import { Show } from '@/lib/api/tmdb_client'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils/cn'

interface ShowCardProps {
  show: Show
}

export default function ShowCard({ show }: ShowCardProps) {
  const title = show.title || show.name || 'Untitled'
  const releaseDate = show.release_date || show.first_air_date
  const year = releaseDate ? new Date(releaseDate).getFullYear() : null
  const posterUrl = show.poster_path 
    ? `https://image.tmdb.org/t/p/w300${show.poster_path}`
    : '/placeholder-poster.svg'
  const mediaType = show.media_type || 'movie'
  const showUrl = `/show-details/${mediaType}/${show.id}`
  
  return (
    <Link href={showUrl}>
      <Card className="group cursor-pointer overflow-hidden transition-transform hover:scale-105">
        <div className="relative aspect-[2/3]">
          <Image
            src={posterUrl}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
            unoptimized={posterUrl.includes('placeholder')}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
        
        <div className="p-3">
          <h3 className="font-medium text-sm line-clamp-1">{title}</h3>
          <div className="flex items-center justify-between mt-1">
            <span className="text-xs text-muted-foreground">
              {year || 'TBA'}
            </span>
            {show.vote_average && show.vote_average > 0 && (
              <div className="flex items-center gap-1">
                <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                <span className="text-xs">{show.vote_average.toFixed(1)}</span>
              </div>
            )}
          </div>
        </div>
      </Card>
    </Link>
  )
}