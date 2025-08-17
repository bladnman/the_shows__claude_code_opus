'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

interface CastMember {
  id: number;
  name: string;
  character: string;
  profile_path?: string | null;
  order: number;
}

interface CastSectionProps {
  showId: string;
  type: 'movie' | 'tv';
}

export default function CastSection({ showId, type }: CastSectionProps) {
  const [cast, setCast] = useState<CastMember[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchCast = async () => {
      try {
        const tmdbApiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;
        if (!tmdbApiKey) {
          throw new Error('TMDB API key is not configured');
        }
        const response = await fetch(
          `https://api.themoviedb.org/3/${type}/${showId}/credits?api_key=${tmdbApiKey}`
        );
        if (response.ok) {
          const data = await response.json();
          setCast(data.cast?.slice(0, 12) || []);
        }
      } catch (error) {
        console.error('Error fetching cast:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchCast();
  }, [showId, type]);
  
  if (loading || !cast.length) return null;
  
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Cast</h3>
      <div className="flex gap-4 overflow-x-auto pb-2 -mx-6 px-6">
        {cast.map((member) => (
          <div
            key={member.id}
            className="flex-shrink-0 text-center"
          >
            <div className="relative w-20 h-20 mx-auto mb-2">
              {member.profile_path ? (
                <Image
                  src={`https://image.tmdb.org/t/p/w200${member.profile_path}`}
                  alt={member.name}
                  fill
                  className="object-cover rounded-full"
                />
              ) : (
                <div className="w-full h-full rounded-full bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-400 text-xl font-medium">
                    {member.name.charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
            </div>
            
            <div className="max-w-[90px]">
              <p className="text-xs font-medium text-gray-900 truncate">
                {member.name}
              </p>
              <p className="text-xs text-gray-500 mt-0.5 truncate">
                {member.character}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}