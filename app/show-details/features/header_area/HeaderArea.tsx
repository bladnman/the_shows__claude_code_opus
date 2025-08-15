'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play, Plus, Check } from 'lucide-react';

interface HeaderAreaProps {
  show: {
    id: string;
    title: string;
    backdrop_path?: string;
    overview: string;
    vote_average?: number;
    critics_score?: number;
    trailer_key?: string;
  };
}

export default function HeaderArea({ show }: HeaderAreaProps) {
  const [isInList, setIsInList] = useState(false);
  
  const handleAddToList = () => {
    setIsInList(!isInList);
  };
  
  const handleWatchTrailer = () => {
    if (show.trailer_key) {
      window.open(`https://www.youtube.com/watch?v=${show.trailer_key}`, '_blank');
    }
  };
  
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
      
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
      
      <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
        <div className="container mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            {show.title}
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 max-w-3xl line-clamp-3 mb-6">
            {show.overview}
          </p>
          
          <div className="flex flex-wrap gap-4 mb-6">
            <button
              onClick={handleAddToList}
              className="flex items-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-sm text-white rounded-lg hover:bg-white/30 transition-colors"
            >
              {isInList ? <Check size={20} /> : <Plus size={20} />}
              {isInList ? 'Added to List' : 'Add to List'}
            </button>
            
            {show.trailer_key && (
              <button
                onClick={handleWatchTrailer}
                className="flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors"
              >
                <Play size={20} />
                Watch Trailer
              </button>
            )}
          </div>
          
          <div className="flex gap-6">
            {show.vote_average && (
              <div className="flex flex-col">
                <span className="text-sm text-gray-400">User Score</span>
                <span className="text-2xl font-bold text-accent">
                  {show.vote_average.toFixed(1)}
                </span>
              </div>
            )}
            
            {show.critics_score && (
              <div className="flex flex-col">
                <span className="text-sm text-gray-400">Critics Score</span>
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