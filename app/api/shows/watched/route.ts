import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db/client'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, tmdbId, mediaType, title, posterPath, releaseDate, overview, watched } = body
    
    if (!userId || !tmdbId || !mediaType || !title) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }
    
    const show = await prisma.show.upsert({
      where: {
        userId_tmdbId: {
          userId,
          tmdbId,
        },
      },
      update: {
        watched,
        watchedAt: watched ? new Date() : null,
        updatedAt: new Date(),
      },
      create: {
        userId,
        tmdbId,
        mediaType,
        title,
        posterPath,
        releaseDate,
        overview,
        watched,
        watchedAt: watched ? new Date() : null,
      },
    })
    
    return NextResponse.json({ success: true, show })
  } catch (error) {
    console.error('Watched update error:', error)
    return NextResponse.json({ error: 'Failed to update watched' }, { status: 500 })
  }
}