'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface Show {
  id: number;
  title?: string;
  name?: string;
  poster_path?: string;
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
        const response = await fetch(`/api/shows/${showId}/recommendations?type=${type}`);
        if (response.ok) {
          const data = await response.json();
          console.log('Recommendations data:', data);
          setShows(data.results?.slice(0, 8) || []);
        } else {
          console.error('Failed to fetch recommendations:', response.status);
        }
      } catch (error) {
        console.error('Error fetching recommendations:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchRecommendations();
  }, [showId, type]);
  
  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="h-8 bg-gray-700 rounded w-48 mb-4"></div>
        <div className="flex gap-4 overflow-x-auto">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex-shrink-0 w-36 h-[216px] bg-gray-700 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }
  
  if (!shows.length) return null;
  
  return (
    <div>
      <h2 className="text-2xl font-semibold text-white mb-4">Recommended Shows</h2>
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-600">
        {shows.map((show) => {
          const title = show.title || show.name;
          
          return (
            <Link
              key={show.id}
              href={`/show-details/${type}/${show.id}`}
              className="flex-shrink-0 group relative"
            >
              <div className="relative w-36 h-[216px] rounded-lg overflow-hidden bg-gray-800">
                {show.poster_path ? (
                  <Image
                    src={`https://image.tmdb.org/t/p/w342${show.poster_path}`}
                    alt={title || ''}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-800">
                    <span className="text-gray-500 text-center px-2">{title}</span>
                  </div>
                )}
                
                {show.vote_average && (
                  <div className="absolute top-2 left-2 px-2 py-1 bg-accent text-white text-xs font-bold rounded">
                    {show.vote_average.toFixed(1)}
                  </div>
                )}
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <p className="text-white text-sm font-medium line-clamp-2">
                      {title}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}