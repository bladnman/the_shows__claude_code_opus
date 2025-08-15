'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface CastMember {
  id: number;
  name: string;
  character: string;
  profile_path?: string;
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
        const response = await fetch(`/api/shows/${showId}/cast?type=${type}`);
        if (response.ok) {
          const data = await response.json();
          setCast(data.slice(0, 10));
        }
      } catch (error) {
        console.error('Error fetching cast:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchCast();
  }, [showId]);
  
  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="h-8 bg-gray-700 rounded w-24 mb-4"></div>
        <div className="flex gap-4 overflow-x-auto">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex-shrink-0">
              <div className="w-24 h-24 bg-gray-700 rounded-full mb-2"></div>
              <div className="h-4 bg-gray-700 rounded w-20 mx-auto mb-1"></div>
              <div className="h-3 bg-gray-700 rounded w-16 mx-auto"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  
  if (!cast.length) return null;
  
  return (
    <div>
      <h2 className="text-2xl font-semibold text-white mb-4">Cast</h2>
      <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-600">
        {cast.map((member) => (
          <Link
            key={member.id}
            href={`/person/${member.id}`}
            className="flex-shrink-0 group text-center"
          >
            <div className="relative w-24 h-24 md:w-28 md:h-28 mx-auto mb-3">
              {member.profile_path ? (
                <Image
                  src={`https://image.tmdb.org/t/p/w185${member.profile_path}`}
                  alt={member.name}
                  fill
                  className="object-cover rounded-full group-hover:ring-4 ring-accent transition-all duration-300"
                />
              ) : (
                <div className="w-full h-full rounded-full bg-gray-700 flex items-center justify-center">
                  <span className="text-gray-500 text-2xl">
                    {member.name.charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
            </div>
            
            <div className="max-w-[120px]">
              <p className="text-white font-medium text-sm group-hover:text-accent transition-colors truncate">
                {member.name}
              </p>
              <p className="text-gray-400 text-xs mt-1 truncate">
                {member.character}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}