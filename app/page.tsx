import { Suspense } from 'react'
import TrendingSection from './features/trending_section/TrendingSection'
import PopularSection from './features/popular_section/PopularSection'
import NowPlayingSection from './features/now_playing_section/NowPlayingSection'

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-4xl font-bold mb-2">The Shows</h1>
        <p className="text-muted-foreground">
          Discover, track, and rate your favorite movies and TV shows
        </p>
      </section>
      
      <Suspense fallback={<div>Loading trending...</div>}>
        <TrendingSection />
      </Suspense>
      
      <Suspense fallback={<div>Loading popular...</div>}>
        <PopularSection />
      </Suspense>
      
      <Suspense fallback={<div>Loading now playing...</div>}>
        <NowPlayingSection />
      </Suspense>
    </div>
  )
}