import { ShowDetails } from '@/lib/api/tmdb_client'

export interface TransformedShowData extends Omit<ShowDetails, 'id'> {
  type: 'movie' | 'tv'
  id: string
  title: string
  critics_score: number
}

export function transformShowData(
  show: ShowDetails,
  type: 'movie' | 'tv',
  showId: number
): TransformedShowData {
  return {
    ...show,
    type,
    id: showId.toString(),
    title: show.title || show.name || 'Untitled',
    critics_score: Math.round((show.vote_average || 0) * 10),
  }
}