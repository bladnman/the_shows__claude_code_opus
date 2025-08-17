'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

interface Season {
  id: number;
  season_number: number;
  name: string;
  poster_path?: string | null;
  episode_count: number;
  air_date?: string;
  overview?: string;
}

interface SeasonsSectionProps {
  showId: string;
  type: 'movie' | 'tv';
}

export default function SeasonsSection({ showId, type }: SeasonsSectionProps) {
  const [seasons, setSeasons] = useState<Season[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    if (type !== 'tv') {
      setLoading(false);
      return;
    }
    
    const fetchSeasons = async () => {
      try {
        const tmdbApiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;
        if (!tmdbApiKey) {
          throw new Error('TMDB API key is not configured');
        }
        const response = await fetch(
          `https://api.themoviedb.org/3/tv/${showId}?api_key=${tmdbApiKey}`
        );
        if (response.ok) {
          const data = await response.json();
          setSeasons(data.seasons || []);
        }
      } catch (error) {
        console.error('Error fetching seasons:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchSeasons();
  }, [showId, type]);
  
  if (type !== 'tv' || loading || !seasons.length) return null;
  
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Seasons</h3>
      <div className="flex gap-4 overflow-x-auto pb-2 -mx-6 px-6">
        {seasons.map((season) => (
          <div
            key={season.id}
            className="flex-shrink-0 group cursor-pointer"
          >
            <div className="relative w-36 h-52 rounded-lg overflow-hidden bg-gray-200">
              {season.poster_path ? (
                <Image
                  src={`https://image.tmdb.org/t/p/w342${season.poster_path}`}
                  alt={season.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gray-300">
                  <span className="text-gray-500 text-sm text-center px-2">{season.name}</span>
                </div>
              )}
              
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                <h4 className="text-white font-medium text-sm">{season.name}</h4>
                <p className="text-gray-300 text-xs">
                  {season.episode_count} Episodes
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}