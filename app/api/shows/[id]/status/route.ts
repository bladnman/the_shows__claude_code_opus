import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db/client'

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const params = await context.params
    const userId = request.nextUrl.searchParams.get('userId')
    const tmdbId = parseInt(params.id)
    
    if (!userId || isNaN(tmdbId)) {
      return NextResponse.json({ error: 'Invalid parameters' }, { status: 400 })
    }
    
    const show = await prisma.show.findUnique({
      where: {
        userId_tmdbId: {
          userId,
          tmdbId,
        },
      },
    })
    
    if (!show) {
      return NextResponse.json({
        watchlist: false,
        watched: false,
        rating: null,
      })
    }
    
    return NextResponse.json({
      watchlist: show.watchlist,
      watched: show.watched,
      rating: show.rating,
    })
  } catch (error) {
    console.error('Status fetch error:', error)
    return NextResponse.json({ error: 'Failed to fetch status' }, { status: 500 })
  }
}