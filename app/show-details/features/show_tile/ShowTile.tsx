'use client';

import Image from 'next/image';
import Link from 'next/link';

interface ShowTileProps {
  show: {
    id: number;
    title?: string;
    name?: string;
    poster_path?: string | null;
    vote_average?: number;
    media_type?: string;
  };
  type: 'movie' | 'tv';
}

export default function ShowTile({ show, type }: ShowTileProps) {
  const title = show.title || show.name || 'Untitled';
  const rating = show.vote_average ? Math.round(show.vote_average * 10) : 0;
  const mediaType = show.media_type || type;
  
  return (
    <Link
      href={`/show-details/${mediaType}/${show.id}`}
      className="flex-shrink-0 group"
    >
      <div className="relative w-32 md:w-40">
        <div className="relative aspect-[2/3] bg-gray-200 rounded-lg overflow-hidden">
          {show.poster_path ? (
            <Image
              src={`https://image.tmdb.org/t/p/w342${show.poster_path}`}
              alt={title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-300">
              <span className="text-gray-500 text-sm text-center px-2">{title}</span>
            </div>
          )}
          
          {rating > 0 && (
            <div className="absolute top-2 right-2 w-10 h-10 bg-accent rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">{rating}</span>
            </div>
          )}
        </div>
        
        <h4 className="mt-2 text-sm font-medium text-gray-900 truncate group-hover:text-accent transition-colors">
          {title}
        </h4>
      </div>
    </Link>
  );
}