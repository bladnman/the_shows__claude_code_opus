import HeaderArea from '../../features/header_area/HeaderArea'
import InfoProduction from '../../features/info_production/InfoProduction'
import ShowActions from '../../features/show_actions/ShowActions'
import SeasonsSection from '../../features/seasons_section/SeasonsSection'
import CastSection from '../../features/cast_section/CastSection'
import WhereToWatch from '../../features/where_to_watch/WhereToWatch'
import RecommendedShows from '../../features/recommended_shows/RecommendedShows'
import SimilarShows from '../../features/similar_shows/SimilarShows'
import { useShowDetails } from './hooks/use_show_details'
import { transformShowData } from './utils/transform_show_data'

interface ShowDetailsPageProps {
  params: Promise<{
    type: 'movie' | 'tv'
    id: string
  }>
}

export default async function ShowDetailsPage({ params }: ShowDetailsPageProps) {
  const { type, id } = await params
  const { show, showId } = await useShowDetails(type, id)
  const showData = transformShowData(show, type, showId)
  
  return (
    <div className="min-h-screen bg-background -mx-4 -mt-4">
      <HeaderArea show={showData} />
      
      <div className="container mx-auto px-4 py-8 space-y-12">
        <ShowActions 
          showId={showId}
          mediaType={type}
          title={showData.title}
          posterPath={show.poster_path ?? null}
          releaseDate={show.release_date || show.first_air_date || null}
          overview={show.overview ?? null}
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