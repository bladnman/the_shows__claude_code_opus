'use client';

import { useEffect, useState } from 'react';
import ShowTile from '../show_tile/ShowTile';

interface Show {
  id: number;
  title?: string;
  name?: string;
  poster_path?: string | null;
  vote_average?: number;
}

interface RecommendedShowsProps {
  showId: string;
  type: 'movie' | 'tv';
}

export default function RecommendedShows({ showId, type }: RecommendedShowsProps) {
  const [shows, setShows] = useState<Show[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const tmdbApiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;
        if (!tmdbApiKey) {
          throw new Error('TMDB API key is not configured');
        }
        const response = await fetch(
          `https://api.themoviedb.org/3/${type}/${showId}/recommendations?api_key=${tmdbApiKey}`
        );
        if (response.ok) {
          const data = await response.json();
          setShows(data.results?.slice(0, 8) || []);
        }
      } catch (error) {
        console.error('Error fetching recommendations:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchRecommendations();
  }, [showId, type]);
  
  if (loading || !shows.length) return null;
  
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Recommended Shows</h3>
      <div className="flex gap-3 overflow-x-auto pb-2 -mx-6 px-6">
        {shows.map((show) => (
          <ShowTile key={show.id} show={show} type={type} />
        ))}
      </div>
    </div>
  );
}