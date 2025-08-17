'use client';

import { useEffect, useState } from 'react';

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
        const tmdbApiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;
        if (!tmdbApiKey) {
          throw new Error('TMDB API key is not configured');
        }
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
  
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Where to Watch</h3>
      
      <div className="space-y-4">
        {providers.flatrate && providers.flatrate.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-2">Stream</h4>
            <div className="flex flex-wrap gap-2">
              {providers.flatrate.map((provider) => (
                <button
                  key={provider.provider_id}
                  className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors text-sm text-gray-700"
                >
                  {provider.provider_name}
                </button>
              ))}
            </div>
          </div>
        )}
        
        {providers.rent && providers.rent.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-2">Rent</h4>
            <div className="flex flex-wrap gap-2">
              {providers.rent.map((provider) => (
                <button
                  key={provider.provider_id}
                  className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors text-sm text-gray-700"
                >
                  {provider.provider_name}
                </button>
              ))}
            </div>
          </div>
        )}
        
        {providers.buy && providers.buy.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-2">Buy</h4>
            <div className="flex flex-wrap gap-2">
              {providers.buy.map((provider) => (
                <button
                  key={provider.provider_id}
                  className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors text-sm text-gray-700"
                >
                  {provider.provider_name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}