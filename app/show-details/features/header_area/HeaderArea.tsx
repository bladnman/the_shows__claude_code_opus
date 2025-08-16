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
  const userScore = show.vote_average ? Math.round(show.vote_average * 10) : 0;
  
  return (
    <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden bg-black">
      {show.backdrop_path && (
        <Image
          src={`https://image.tmdb.org/t/p/original${show.backdrop_path}`}
          alt={show.title}
          fill
          className="object-cover opacity-80"
          priority
        />
      )}
      
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
      
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">
            {show.title}
          </h1>
          
          {show.overview && (
            <p className="text-base md:text-lg text-gray-200 max-w-2xl line-clamp-2 mb-5">
              {show.overview}
            </p>
          )}
          
          <div className="flex items-center gap-6 mb-5">
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16">
                <svg className="w-16 h-16 transform -rotate-90">
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    stroke="#333"
                    strokeWidth="4"
                    fill="none"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    stroke="#FF2600"
                    strokeWidth="4"
                    fill="none"
                    strokeDasharray={`${userScore * 1.76} 176`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">{userScore}</span>
                </div>
              </div>
              <span className="text-white text-sm">User<br/>Score</span>
            </div>
            
            {show.critics_score && (
              <div className="flex items-center gap-2">
                <span className="text-3xl font-bold text-white">{show.critics_score}%</span>
                <span className="text-white text-sm">Critics</span>
              </div>
            )}
          </div>
          
          <div className="flex gap-3">
            <button className="px-5 py-2.5 bg-accent text-white rounded-md hover:bg-accent/90 transition-colors flex items-center gap-2">
              <span className="text-lg">+</span>
              Add to List
            </button>
            
            {show.trailer_key && (
              <button
                onClick={handleWatchTrailer}
                className="px-5 py-2.5 bg-gray-700 text-white rounded-md hover:bg-gray-600 transition-colors flex items-center gap-2"
              >
                <Play size={18} />
                Watch Trailer
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}