'use client';

import { Flame, Heart, List, Clock } from 'lucide-react';
import ExcitementTile from '../excitement_tiles/ExcitementTile';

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

interface ExcitementSectionProps {
  title: string;
  shows: Show[];
  level: 'highly-excited' | 'excited' | 'on-list' | 'history';
}

export default function ExcitementSection({ title, shows, level }: ExcitementSectionProps) {
  const getIcon = () => {
    switch (level) {
      case 'highly-excited':
        return <Flame className="w-5 h-5 text-accent" />;
      case 'excited':
        return <Heart className="w-5 h-5 text-accent" />;
      case 'on-list':
        return <List className="w-5 h-5 text-accent" />;
      case 'history':
        return <Clock className="w-5 h-5 text-accent" />;
    }
  };
  
  const getTileSize = () => {
    switch (level) {
      case 'highly-excited':
        return 'large';
      case 'excited':
        return 'medium';
      default:
        return 'small';
    }
  };
  
  const getVariant = () => {
    return level === 'highly-excited' ? 'backdrop' : 'poster';
  };
  
  if (!shows.length) return null;
  
  return (
    <section className="mb-8">
      <div className="flex items-center gap-2 mb-4">
        {getIcon()}
        <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
      </div>
      
      <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4">
        {shows.map((show) => (
          <ExcitementTile
            key={show.id}
            show={show}
            size={getTileSize()}
            variant={getVariant()}
          />
        ))}
      </div>
    </section>
  );
}