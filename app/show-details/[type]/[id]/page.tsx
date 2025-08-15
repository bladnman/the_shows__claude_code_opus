import { notFound } from 'next/navigation'
import Image from 'next/image'
import { tmdb, ShowDetails } from '@/lib/api/tmdb_client'
import { tmdbCache } from '@/lib/cache/tmdb_cache'
import ShowActions from '../../features/show_actions/ShowActions'

interface ShowDetailsPageProps {
  params: Promise<{
    type: 'movie' | 'tv'
    id: string
  }>
}

export default async function ShowDetailsPage({ params }: ShowDetailsPageProps) {
  const { type, id } = await params
  const showId = parseInt(id)
  
  if (isNaN(showId)) {
    notFound()
  }
  
  const cacheKey = `/${type}/${showId}`
  const cacheParams = {}
  
  let show = await tmdbCache.get<ShowDetails>(cacheKey, cacheParams)
  
  if (!show) {
    try {
      if (type === 'movie') {
        show = await tmdb.getMovieDetails(showId)
      } else {
        show = await tmdb.getTVDetails(showId)
      }
      await tmdbCache.set(cacheKey, cacheParams, show)
    } catch (error) {
      notFound()
    }
  }
  
  const title = show.title || show.name || 'Untitled'
  const releaseDate = show.release_date || show.first_air_date
  const year = releaseDate ? new Date(releaseDate).getFullYear() : null
  const posterUrl = show.poster_path 
    ? `https://image.tmdb.org/t/p/w500${show.poster_path}`
    : '/placeholder-poster.svg'
  const backdropUrl = show.backdrop_path
    ? `https://image.tmdb.org/t/p/original${show.backdrop_path}`
    : null
  
  return (
    <div>
      {backdropUrl && (
        <div className="relative h-[400px] -mt-8 -mx-4 mb-8">
          <Image
            src={backdropUrl}
            alt={title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        </div>
      )}
      
      <div className="grid md:grid-cols-[300px_1fr] gap-8">
        <div>
          <div className="relative aspect-[2/3] rounded-lg overflow-hidden">
            <Image
              src={posterUrl}
              alt={title}
              fill
              className="object-cover"
              priority
              unoptimized={posterUrl.includes('placeholder')}
            />
          </div>
        </div>
        
        <div className="space-y-6">
          <div>
            <h1 className="text-4xl font-bold">{title}</h1>
            {year && <p className="text-xl text-muted-foreground mt-1">{year}</p>}
          </div>
          
          <ShowActions 
            showId={showId}
            mediaType={type}
            title={title}
            posterPath={show.poster_path}
            releaseDate={releaseDate || null}
            overview={show.overview}
          />
          
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-semibold mb-2">Overview</h2>
              <p className="text-muted-foreground leading-relaxed">
                {show.overview || 'No overview available.'}
              </p>
            </div>
            
            {show.genres && show.genres.length > 0 && (
              <div>
                <h3 className="font-semibold mb-2">Genres</h3>
                <div className="flex flex-wrap gap-2">
                  {show.genres.map((genre) => (
                    <span
                      key={genre.id}
                      className="px-3 py-1 bg-muted rounded-full text-sm"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
            
            <div className="grid grid-cols-2 gap-4">
              {show.vote_average > 0 && (
                <div>
                  <h3 className="font-semibold mb-1">TMDB Rating</h3>
                  <p className="text-2xl">{show.vote_average.toFixed(1)}/10</p>
                  <p className="text-sm text-muted-foreground">
                    {show.vote_count.toLocaleString()} votes
                  </p>
                </div>
              )}
              
              {type === 'movie' && show.runtime && (
                <div>
                  <h3 className="font-semibold mb-1">Runtime</h3>
                  <p>{show.runtime} minutes</p>
                </div>
              )}
              
              {type === 'tv' && (
                <>
                  {show.number_of_seasons && (
                    <div>
                      <h3 className="font-semibold mb-1">Seasons</h3>
                      <p>{show.number_of_seasons}</p>
                    </div>
                  )}
                  {show.number_of_episodes && (
                    <div>
                      <h3 className="font-semibold mb-1">Episodes</h3>
                      <p>{show.number_of_episodes}</p>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}