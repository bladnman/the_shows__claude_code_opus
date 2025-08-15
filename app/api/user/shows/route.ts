import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db/client'
import { Show } from '@/lib/api/tmdb_client'

export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get('userId')
    const filter = request.nextUrl.searchParams.get('filter')
    
    if (!userId) {
      return NextResponse.json({ error: 'User ID required' }, { status: 400 })
    }
    
    let whereClause: any = { userId }
    
    if (filter === 'watchlist') {
      whereClause.watchlist = true
    } else if (filter === 'watched') {
      whereClause.watched = true
    } else if (filter === 'rated') {
      whereClause.rating = { not: null }
    }
    
    const userShows = await prisma.show.findMany({
      where: whereClause,
      orderBy: { updatedAt: 'desc' },
    })
    
    // Convert to TMDB format for ShowGrid component
    const shows: Show[] = userShows.map(show => ({
      id: show.tmdbId,
      title: show.mediaType === 'movie' ? show.title : undefined,
      name: show.mediaType === 'tv' ? show.title : undefined,
      poster_path: show.posterPath,
      backdrop_path: null,
      release_date: show.mediaType === 'movie' ? (show.releaseDate || undefined) : undefined,
      first_air_date: show.mediaType === 'tv' ? (show.releaseDate || undefined) : undefined,
      overview: show.overview,
      vote_average: show.rating || 0,
      vote_count: 0,
      popularity: 0,
      media_type: show.mediaType as 'movie' | 'tv',
    }))
    
    return NextResponse.json({ shows })
  } catch (error) {
    console.error('User shows fetch error:', error)
    return NextResponse.json({ error: 'Failed to fetch shows' }, { status: 500 })
  }
}