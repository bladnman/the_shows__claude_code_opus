import SearchForm from './features/search_form/SearchForm'
import SearchResults from './features/search_results/SearchResults'

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; type?: string; page?: string }>
}) {
  const params = await searchParams
  const query = params.q || ''
  const type = params.type || 'all'
  const page = parseInt(params.page || '1')
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Search</h1>
        <p className="text-muted-foreground">
          Find movies and TV shows
        </p>
      </div>
      
      <SearchForm initialQuery={query} initialType={type} />
      
      {query && (
        <SearchResults query={query} type={type} page={page} />
      )}
    </div>
  )
}