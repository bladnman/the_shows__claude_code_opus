'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface Season {
  id: number;
  season_number: number;
  name: string;
  poster_path?: string;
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
    const fetchSeasons = async () => {
      try {
        const response = await fetch(`/api/shows/${showId}/seasons?type=${type}`);
        if (response.ok) {
          const data = await response.json();
          setSeasons(data);
        }
      } catch (error) {
        console.error('Error fetching seasons:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchSeasons();
  }, [showId]);
  
  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="h-8 bg-gray-700 rounded w-32 mb-4"></div>
        <div className="flex gap-4 overflow-x-auto">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex-shrink-0 w-48 h-72 bg-gray-700 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }
  
  if (!seasons.length) return null;
  
  const getSeasonStatus = (airDate?: string) => {
    if (!airDate) return null;
    const date = new Date(airDate);
    const now = new Date();
    if (date > now) {
      return `Coming ${date.getFullYear()}`;
    }
    return null;
  };
  
  return (
    <div>
      <h2 className="text-2xl font-semibold text-white mb-4">Seasons</h2>
      <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-600">
        {seasons.map((season) => {
          const status = getSeasonStatus(season.air_date);
          
          return (
            <Link
              key={season.id}
              href={`/show-details/tv/${showId}/season/${season.season_number}`}
              className="flex-shrink-0 group"
            >
              <div className="relative w-48 h-72 rounded-lg overflow-hidden bg-gray-800">
                {season.poster_path ? (
                  <Image
                    src={`https://image.tmdb.org/t/p/w342${season.poster_path}`}
                    alt={season.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-800">
                    <span className="text-gray-500">No Image</span>
                  </div>
                )}
                
                {status && (
                  <div className="absolute top-2 right-2 px-2 py-1 bg-accent text-white text-xs font-semibold rounded">
                    {status}
                  </div>
                )}
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <div className="mt-3">
                <h3 className="text-white font-medium group-hover:text-accent transition-colors">
                  {season.name}
                </h3>
                <p className="text-sm text-gray-400">
                  {season.episode_count} Episodes
                  {season.air_date && (
                    <span> • {new Date(season.air_date).getFullYear()}</span>
                  )}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}