import HeaderArea from '../../features/header_area/HeaderArea'
import InfoProduction from '../../features/info_production/InfoProduction'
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
    <div className="min-h-screen bg-gray-50">
      <HeaderArea show={showData} />
      
      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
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