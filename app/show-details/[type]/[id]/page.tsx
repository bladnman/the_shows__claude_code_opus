import { notFound } from 'next/navigation'
import { tmdb, ShowDetails } from '@/lib/api/tmdb_client'
import { tmdbCache } from '@/lib/cache/tmdb_cache'
import HeaderArea from '../../features/header_area/HeaderArea'
import InfoProduction from '../../features/info_production/InfoProduction'
import ShowActions from '../../features/show_actions/ShowActions'
import SeasonsSection from '../../features/seasons_section/SeasonsSection'
import CastSection from '../../features/cast_section/CastSection'
import WhereToWatch from '../../features/where_to_watch/WhereToWatch'
import RecommendedShows from '../../features/recommended_shows/RecommendedShows'
import SimilarShows from '../../features/similar_shows/SimilarShows'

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
  
  const showData = {
    ...show,
    type,
    id: showId.toString(),
    title: show.title || show.name || 'Untitled',
    critics_score: Math.round((show.vote_average || 0) * 10),
  }
  
  return (
    <div className="min-h-screen bg-black -mx-4 -mt-4">
      <HeaderArea show={showData} />
      
      <div className="container mx-auto px-4 py-8 space-y-12">
        <ShowActions 
          showId={showId}
          mediaType={type}
          title={showData.title}
          posterPath={show.poster_path}
          releaseDate={show.release_date || show.first_air_date}
          overview={show.overview}
        />
        
        <InfoProduction show={showData} />
        
        {type === 'tv' && <SeasonsSection showId={id} type={type} />}
        
        <CastSection showId={id} type={type} />
        
        <WhereToWatch showId={id} type={type} />
        
        <RecommendedShows showId={id} type={type} />
        
        <SimilarShows showId={id} type={type} />
      </div>
    </div>
  )
}