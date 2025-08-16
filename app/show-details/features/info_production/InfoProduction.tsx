interface InfoProductionProps {
  show: {
    first_air_date?: string;
    release_date?: string;
    genres?: Array<{ id: number; name: string }>;
    created_by?: Array<{ id: number; name: string }>;
    networks?: Array<{ id: number; name: string }>;
    status?: string;
    budget?: number;
    revenue?: number;
    production_companies?: Array<{ id: number; name: string }>;
    runtime?: number;
    number_of_seasons?: number;
    number_of_episodes?: number;
  };
}

export default function InfoProduction({ show }: InfoProductionProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amount);
  };
  
  const formatRuntime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };
  
  const airDate = show.first_air_date || show.release_date;
  
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm">
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Show Details</h3>
          <dl className="space-y-3">
            {airDate && (
              <div className="flex flex-col">
                <dt className="text-sm text-gray-500">
                  {show.first_air_date ? 'First Air Date' : 'Release Date'}
                </dt>
                <dd className="text-sm text-gray-900 mt-0.5">
                  {new Date(airDate).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </dd>
              </div>
            )}
            
            {show.genres && show.genres.length > 0 && (
              <div className="flex flex-col">
                <dt className="text-sm text-gray-500">Genres</dt>
                <dd className="text-sm text-gray-900 mt-0.5">
                  {show.genres.map(g => g.name).join(', ')}
                </dd>
              </div>
            )}
            
            {show.created_by && show.created_by.length > 0 && (
              <div className="flex flex-col">
                <dt className="text-sm text-gray-500">Created by</dt>
                <dd className="text-sm text-gray-900 mt-0.5">
                  {show.created_by.map(c => c.name).join(', ')}
                </dd>
              </div>
            )}
            
            {show.networks && show.networks.length > 0 && (
              <div className="flex flex-col">
                <dt className="text-sm text-gray-500">Network</dt>
                <dd className="text-sm text-gray-900 mt-0.5">
                  {show.networks.map(n => n.name).join(', ')}
                </dd>
              </div>
            )}
            
            {show.runtime && (
              <div className="flex flex-col">
                <dt className="text-sm text-gray-500">Runtime</dt>
                <dd className="text-sm text-gray-900 mt-0.5">
                  {formatRuntime(show.runtime)}
                </dd>
              </div>
            )}
            
            {show.number_of_seasons && (
              <div className="flex flex-col">
                <dt className="text-sm text-gray-500">Seasons</dt>
                <dd className="text-sm text-gray-900 mt-0.5">
                  {show.number_of_seasons}
                </dd>
              </div>
            )}
            
            {show.number_of_episodes && (
              <div className="flex flex-col">
                <dt className="text-sm text-gray-500">Episodes</dt>
                <dd className="text-sm text-gray-900 mt-0.5">
                  {show.number_of_episodes}
                </dd>
              </div>
            )}
          </dl>
        </div>
        
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Production</h3>
          <dl className="space-y-3">
            {show.status && (
              <div className="flex flex-col">
                <dt className="text-sm text-gray-500">Status</dt>
                <dd className="text-sm text-gray-900 mt-0.5">{show.status}</dd>
              </div>
            )}
            
            {show.budget && show.budget > 0 && (
              <div className="flex flex-col">
                <dt className="text-sm text-gray-500">Budget</dt>
                <dd className="text-sm text-gray-900 mt-0.5">
                  {formatCurrency(show.budget)}
                </dd>
              </div>
            )}
            
            {show.revenue && show.revenue > 0 && (
              <div className="flex flex-col">
                <dt className="text-sm text-gray-500">Revenue</dt>
                <dd className="text-sm text-gray-900 mt-0.5">
                  {formatCurrency(show.revenue).replace('$0', 'Record viewership for HBO')}
                </dd>
              </div>
            )}
            
            {show.production_companies && show.production_companies.length > 0 && (
              <div className="flex flex-col">
                <dt className="text-sm text-gray-500">Production Companies</dt>
                <dd className="text-sm text-gray-900 mt-0.5">
                  {show.production_companies.map(c => c.name).join(', ')}
                </dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </div>
  );
}