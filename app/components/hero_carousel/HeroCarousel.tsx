'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Plus, Info } from 'lucide-react';
import Link from 'next/link';

interface Show {
  id: number;
  title?: string;
  name?: string;
  backdrop_path?: string;
  overview?: string;
  vote_average?: number;
  media_type?: string;
}

interface HeroCarouselProps {
  shows: Show[];
  showType: 'trending' | 'popular';
  onToggle: () => void;
}

export default function HeroCarousel({ shows, showType, onToggle }: HeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % shows.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [shows.length, isClient]);

  if (!shows.length || !isClient) return null;

  const currentShow = shows[currentIndex];
  const title = currentShow.title || currentShow.name || 'Untitled';
  const mediaType = currentShow.media_type || 'movie';

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + shows.length) % shows.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % shows.length);
  };

  return (
    <div className="relative w-full h-[500px] md:h-[600px] bg-black overflow-hidden">
      {currentShow.backdrop_path && (
        <Image
          src={`https://image.tmdb.org/t/p/original${currentShow.backdrop_path}`}
          alt={title}
          fill
          className="object-cover opacity-70"
          priority
        />
      )}
      
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
      
      {/* Toggle Button */}
      <div className="absolute top-6 right-6 z-20">
        <button
          onClick={onToggle}
          className="px-4 py-2 bg-accent text-white rounded-full text-sm font-medium hover:bg-accent/90 transition-colors"
        >
          {showType === 'trending' ? 'Popular' : 'Trending'}
        </button>
      </div>
      
      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 z-10">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">
            {title}
          </h1>
          
          {currentShow.overview && (
            <p className="text-base md:text-lg text-gray-200 max-w-2xl line-clamp-3 mb-6">
              {currentShow.overview}
            </p>
          )}
          
          <div className="flex gap-3">
            <button className="px-5 py-2.5 bg-accent text-white rounded-md hover:bg-accent/90 transition-colors flex items-center gap-2">
              <Plus size={18} />
              Add to List
            </button>
            
            <Link
              href={`/show-details/${mediaType}/${currentShow.id}`}
              className="px-5 py-2.5 bg-gray-700/80 text-white rounded-md hover:bg-gray-600/80 transition-colors flex items-center gap-2"
            >
              <Info size={18} />
              More Info
            </Link>
          </div>
        </div>
      </div>
      
      {/* Navigation Arrows */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
      >
        <ChevronLeft size={24} />
      </button>
      
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
      >
        <ChevronRight size={24} />
      </button>
      
      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {shows.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentIndex ? 'bg-white w-8' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
}