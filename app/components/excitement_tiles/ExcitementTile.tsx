'use client';

import Image from 'next/image';
import Link from 'next/link';

interface Show {
  id: number;
  title?: string;
  name?: string;
  poster_path?: string;
  backdrop_path?: string;
  vote_average?: number;
  media_type?: string;
  release_date?: string;
  first_air_date?: string;
}

interface ExcitementTileProps {
  show: Show;
  size: 'large' | 'medium' | 'small';
  variant?: 'poster' | 'backdrop';
}

export default function ExcitementTile({ show, size, variant = 'poster' }: ExcitementTileProps) {
  const title = show.title || show.name || 'Untitled';
  const rating = show.vote_average ? Math.round(show.vote_average * 10) : 0;
  const mediaType = show.media_type || 'movie';
  const year = new Date(show.release_date || show.first_air_date || '').getFullYear();
  
  const sizeClasses = {
    large: variant === 'backdrop' ? 'w-72 h-40' : 'w-48 h-72',
    medium: variant === 'backdrop' ? 'w-56 h-32' : 'w-36 h-54',
    small: 'w-28 h-42'
  };
  
  const imagePath = variant === 'backdrop' ? show.backdrop_path : show.poster_path;
  const imageSize = variant === 'backdrop' ? 'w780' : 'w342';
  
  return (
    <Link
      href={`/show-details/${mediaType}/${show.id}`}
      className="flex-shrink-0 group"
    >
      <div className={`relative ${sizeClasses[size]} rounded-lg overflow-hidden bg-gray-800`}>
        {imagePath ? (
          <Image
            src={`https://image.tmdb.org/t/p/${imageSize}${imagePath}`}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-700">
            <span className="text-gray-400 text-sm text-center px-2">{title}</span>
          </div>
        )}
        
        {rating > 0 && (
          <div className="absolute top-2 right-2 w-10 h-10 bg-accent rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-bold">{rating}</span>
          </div>
        )}
        
        {variant === 'backdrop' && (
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-3">
            <h4 className="text-white font-medium text-sm truncate">{title}</h4>
            <div className="flex items-center gap-2 text-xs text-gray-300">
              <span>{mediaType === 'tv' ? 'TV' : 'Movie'}</span>
              {year && <span>• {year}</span>}
            </div>
          </div>
        )}
      </div>
      
      {variant === 'poster' && (
        <div className="mt-2 max-w-full">
          <h4 className="text-sm font-medium text-gray-900 truncate">{title}</h4>
          {size === 'small' && year && (
            <p className="text-xs text-gray-500">{year}</p>
          )}
        </div>
      )}
    </Link>
  );
}