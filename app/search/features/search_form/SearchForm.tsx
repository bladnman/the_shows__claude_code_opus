'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface SearchFormProps {
  initialQuery?: string
  initialType?: string
}

export default function SearchForm({ initialQuery = '', initialType = 'all' }: SearchFormProps) {
  const router = useRouter()
  const [query, setQuery] = useState(initialQuery)
  const [type, setType] = useState(initialType)
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}&type=${type}`)
    }
  }
  
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for movies or TV shows..."
          className="flex-1 px-4 py-2 border border-input rounded-md bg-background"
        />
        <Button type="submit">
          <Search className="h-4 w-4 mr-2" />
          Search
        </Button>
      </div>
      
      <div className="flex gap-2">
        <label className="flex items-center gap-2">
          <input
            type="radio"
            value="all"
            checked={type === 'all'}
            onChange={(e) => setType(e.target.value)}
          />
          <span className="text-sm">All</span>
        </label>
        <label className="flex items-center gap-2">
          <input
            type="radio"
            value="movie"
            checked={type === 'movie'}
            onChange={(e) => setType(e.target.value)}
          />
          <span className="text-sm">Movies</span>
        </label>
        <label className="flex items-center gap-2">
          <input
            type="radio"
            value="tv"
            checked={type === 'tv'}
            onChange={(e) => setType(e.target.value)}
          />
          <span className="text-sm">TV Shows</span>
        </label>
      </div>
    </form>
  )
}