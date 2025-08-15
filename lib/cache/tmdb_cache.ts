import { prisma } from '@/lib/db/client'

interface CacheOptions {
  ttl?: number // Time to live in seconds
}

const DEFAULT_TTL = {
  search: 3600,      // 1 hour
  trending: 3600,    // 1 hour  
  popular: 7200,     // 2 hours
  details: 86400,    // 24 hours
  nowPlaying: 1800,  // 30 minutes
  airingToday: 1800, // 30 minutes
}

export class TMDBCache {
  async get<T>(endpoint: string, params: Record<string, any>): Promise<T | null> {
    try {
      const paramsKey = JSON.stringify(params)
      const cached = await prisma.cachedResponse.findUnique({
        where: {
          endpoint_params: {
            endpoint,
            params: paramsKey,
          },
        },
      })
      
      if (!cached) return null
      
      // Check if expired
      if (new Date() > cached.expiresAt) {
        await prisma.cachedResponse.delete({
          where: { id: cached.id },
        })
        return null
      }
      
      console.log(`Cache HIT: ${endpoint}`)
      return JSON.parse(cached.response) as T
    } catch (error) {
      console.error('Cache get error:', error)
      return null
    }
  }
  
  async set<T>(
    endpoint: string, 
    params: Record<string, any>, 
    data: T, 
    options: CacheOptions = {}
  ): Promise<void> {
    try {
      const paramsKey = JSON.stringify(params)
      const ttl = options.ttl || this.getDefaultTTL(endpoint)
      const expiresAt = new Date(Date.now() + ttl * 1000)
      
      await prisma.cachedResponse.upsert({
        where: {
          endpoint_params: {
            endpoint,
            params: paramsKey,
          },
        },
        update: {
          response: JSON.stringify(data),
          ttl,
          expiresAt,
        },
        create: {
          endpoint,
          params: paramsKey,
          response: JSON.stringify(data),
          ttl,
          expiresAt,
        },
      })
      
      console.log(`Cache SET: ${endpoint}`)
    } catch (error) {
      console.error('Cache set error:', error)
    }
  }
  
  async invalidate(endpoint: string, params?: Record<string, any>): Promise<void> {
    try {
      if (params) {
        const paramsKey = JSON.stringify(params)
        await prisma.cachedResponse.deleteMany({
          where: {
            endpoint,
            params: paramsKey,
          },
        })
      } else {
        await prisma.cachedResponse.deleteMany({
          where: { endpoint },
        })
      }
    } catch (error) {
      console.error('Cache invalidate error:', error)
    }
  }
  
  async cleanup(): Promise<void> {
    try {
      const deleted = await prisma.cachedResponse.deleteMany({
        where: {
          expiresAt: {
            lt: new Date(),
          },
        },
      })
      console.log(`Cleaned up ${deleted.count} expired cache entries`)
    } catch (error) {
      console.error('Cache cleanup error:', error)
    }
  }
  
  private getDefaultTTL(endpoint: string): number {
    if (endpoint.includes('search')) return DEFAULT_TTL.search
    if (endpoint.includes('trending')) return DEFAULT_TTL.trending
    if (endpoint.includes('popular')) return DEFAULT_TTL.popular
    if (endpoint.includes('now_playing')) return DEFAULT_TTL.nowPlaying
    if (endpoint.includes('airing_today')) return DEFAULT_TTL.airingToday
    if (endpoint.includes('/movie/') || endpoint.includes('/tv/')) return DEFAULT_TTL.details
    return 3600 // Default 1 hour
  }
}

export const tmdbCache = new TMDBCache()