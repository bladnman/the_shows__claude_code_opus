import { notFound } from 'next/navigation';
import HeaderArea from './features/header_area/HeaderArea';
import InfoProduction from './features/info_production/InfoProduction';
import SeasonsSection from './features/seasons_section/SeasonsSection';
import CastSection from './features/cast_section/CastSection';
import WhereToWatch from './features/where_to_watch/WhereToWatch';
import RecommendedShows from './features/recommended_shows/RecommendedShows';
import SimilarShows from './features/similar_shows/SimilarShows';

interface ShowDetailPageProps {
  params: {
    id: string;
  };
}

async function getShowData(id: string) {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/shows/${id}`, {
      next: { revalidate: 3600 }
    });
    
    if (!response.ok) {
      return null;
    }
    
    return response.json();
  } catch (error) {
    console.error('Error fetching show data:', error);
    return null;
  }
}

export default async function ShowDetailPage({ params }: ShowDetailPageProps) {
  const showData = await getShowData(params.id);
  
  if (!showData) {
    notFound();
  }
  
  const isTVShow = showData.type === 'tv';
  
  return (
    <div className="min-h-screen bg-background">
      <HeaderArea show={showData} />
      
      <div className="container mx-auto px-4 py-8 space-y-12">
        <InfoProduction show={showData} />
        
        {isTVShow && <SeasonsSection showId={params.id} />}
        
        <CastSection showId={params.id} />
        
        <WhereToWatch providers={showData.watchProviders} />
        
        <RecommendedShows showId={params.id} />
        
        <SimilarShows showId={params.id} />
      </div>
    </div>
  );
}