'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';

interface Provider {
  provider_id: number;
  provider_name: string;
  logo_path?: string;
  link?: string;
}

interface WhereToWatchProps {
  showId: string;
  type: 'movie' | 'tv';
}

export default function WhereToWatch({ showId, type }: WhereToWatchProps) {
  const [providers, setProviders] = useState<{
    flatrate?: Provider[];
    rent?: Provider[];
    buy?: Provider[];
  }>({});
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchProviders = async () => {
      try {
        const tmdbApiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY || '7d621a3d1e24addb7b6ea9bf8117e683';
        const response = await fetch(
          `https://api.themoviedb.org/3/${type}/${showId}/watch/providers?api_key=${tmdbApiKey}`
        );
        if (response.ok) {
          const data = await response.json();
          setProviders(data.results?.US || {});
        }
      } catch (error) {
        console.error('Error fetching providers:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchProviders();
  }, [showId, type]);
  
  if (loading || (!providers.flatrate?.length && !providers.rent?.length && !providers.buy?.length)) {
    return null;
  }
  
  const renderProviders = (items: Provider[], providerType: string) => (
    <div className="mb-4">
      <h3 className="text-sm text-gray-400 mb-2">{providerType}</h3>
      <div className="flex flex-wrap gap-2">
        {items.map((provider) => (
          <a
            key={provider.provider_id}
            href={provider.link || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-full transition-colors group"
          >
            {provider.logo_path && (
              <div className="relative w-6 h-6">
                <Image
                  src={`https://image.tmdb.org/t/p/w92${provider.logo_path}`}
                  alt={provider.provider_name}
                  fill
                  className="object-contain rounded"
                />
              </div>
            )}
            <span className="text-white text-sm">{provider.provider_name}</span>
            <ExternalLink className="w-3 h-3 text-gray-400 group-hover:text-accent transition-colors" />
          </a>
        ))}
      </div>
    </div>
  );
  
  return (
    <div>
      <h2 className="text-2xl font-semibold text-white mb-4">Where to Watch</h2>
      
      {providers.flatrate && providers.flatrate.length > 0 && renderProviders(providers.flatrate, 'Stream')}
      {providers.rent && providers.rent.length > 0 && renderProviders(providers.rent, 'Rent')}
      {providers.buy && providers.buy.length > 0 && renderProviders(providers.buy, 'Buy')}
    </div>
  );
}