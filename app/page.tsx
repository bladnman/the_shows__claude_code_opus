'use client';

import { useState, useEffect } from 'react';
import HeroCarousel from './components/hero_carousel/HeroCarousel';
import ExcitementSection from './components/excitement_sections/ExcitementSection';

export default function DiscoverPage() {
  const [showType, setShowType] = useState<'trending' | 'popular'>('trending');
  const [heroShows, setHeroShows] = useState([]);
  const [highlyExcitedShows, setHighlyExcitedShows] = useState([]);
  const [excitedShows, setExcitedShows] = useState([]);
  const [onListShows, setOnListShows] = useState([]);
  const [historyShows, setHistoryShows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchShows = async () => {
      try {
        const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;
        if (!apiKey) {
          throw new Error('TMDB API key is not configured');
        }
        
        // Fetch hero carousel shows
        const heroEndpoint = showType === 'trending' 
          ? `https://api.themoviedb.org/3/trending/all/day?api_key=${apiKey}`
          : `https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}`;
        
        const heroRes = await fetch(heroEndpoint);
        const heroData = await heroRes.json();
        setHeroShows(heroData.results?.slice(0, 5) || []);
        
        // Fetch different categories for excitement sections
        const [highlyExcitedRes, excitedRes, onListRes, historyRes] = await Promise.all([
          fetch(`https://api.themoviedb.org/3/movie/top_rated?api_key=${apiKey}`),
          fetch(`https://api.themoviedb.org/3/tv/popular?api_key=${apiKey}`),
          fetch(`https://api.themoviedb.org/3/movie/upcoming?api_key=${apiKey}`),
          fetch(`https://api.themoviedb.org/3/movie/now_playing?api_key=${apiKey}`)
        ]);
        
        const [highlyExcitedData, excitedData, onListData, historyData] = await Promise.all([
          highlyExcitedRes.json(),
          excitedRes.json(),
          onListRes.json(),
          historyRes.json()
        ]);
        
        setHighlyExcitedShows(highlyExcitedData.results?.slice(0, 6) || []);
        setExcitedShows(excitedData.results?.slice(0, 8) || []);
        setOnListShows(onListData.results?.slice(0, 10) || []);
        setHistoryShows(historyData.results?.slice(0, 10) || []);
        
      } catch (error) {
        console.error('Error fetching shows:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchShows();
  }, [showType]);

  const toggleShowType = () => {
    setShowType(prev => prev === 'trending' ? 'popular' : 'trending');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Carousel */}
      <HeroCarousel 
        shows={heroShows} 
        showType={showType}
        onToggle={toggleShowType}
      />
      
      {/* Content Sections */}
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        <ExcitementSection
          title="Highly Excited"
          shows={highlyExcitedShows}
          level="highly-excited"
        />
        
        <ExcitementSection
          title="Excited"
          shows={excitedShows}
          level="excited"
        />
        
        <ExcitementSection
          title="On List"
          shows={onListShows}
          level="on-list"
        />
        
        <ExcitementSection
          title="History"
          shows={historyShows}
          level="history"
        />
      </div>
    </div>
  );
}