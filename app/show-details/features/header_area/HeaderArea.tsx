'use client';

import Image from 'next/image';
import { Play } from 'lucide-react';
import { openTrailer } from './utils/handle_trailer';

interface HeaderAreaProps {
  show: {
    id: string;
    title: string;
    backdrop_path?: string | null;
    overview?: string | null;
    vote_average?: number;
    critics_score?: number;
    trailer_key?: string | null;
  };
}

export default function HeaderArea({ show }: HeaderAreaProps) {
  const handleWatchTrailer = () => openTrailer(show.trailer_key);
  
  return (
    <div className="relative w-full h-[500px] md:h-[600px] overflow-hidden">
      {show.backdrop_path && (
        <Image
          src={`https://image.tmdb.org/t/p/original${show.backdrop_path}`}
          alt={show.title}
          fill
          className="object-cover"
          priority
        />
      )}
      
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
      
      <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
        <div className="container mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            {show.title}
          </h1>
          
          {show.overview && (
            <p className="text-lg md:text-xl text-gray-200 max-w-3xl line-clamp-3 mb-6">
              {show.overview}
            </p>
          )}
          
          <div className="flex flex-wrap gap-4 mb-6">
            {show.trailer_key && (
              <button
                onClick={handleWatchTrailer}
                className="flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-lg hover:bg-accent/90 transition-all duration-300"
              >
                <Play size={20} />
                Watch Trailer
              </button>
            )}
          </div>
          
          <div className="flex gap-6">
            {show.vote_average && (
              <div className="flex flex-col">
                <span className="text-sm text-muted-foreground">User Score</span>
                <span className="text-2xl font-bold text-accent">
                  {show.vote_average.toFixed(1)}
                </span>
              </div>
            )}
            
            {show.critics_score && (
              <div className="flex flex-col">
                <span className="text-sm text-muted-foreground">Critics Score</span>
                <span className="text-2xl font-bold text-accent">
                  {show.critics_score}%
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}