import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db/client'

export async function POST(request: NextRequest) {
  try {
    const { sessionId } = await request.json()
    
    if (!sessionId) {
      return NextResponse.json({ error: 'Session ID required' }, { status: 400 })
    }
    
    // Find or create user by session
    let user = await prisma.user.findUnique({
      where: { sessionId },
    })
    
    if (!user) {
      user = await prisma.user.create({
        data: { sessionId },
      })
    }
    
    return NextResponse.json({ userId: user.id })
  } catch (error) {
    console.error('Session error:', error)
    return NextResponse.json({ error: 'Failed to process session' }, { status: 500 })
  }
}