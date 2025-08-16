import Link from 'next/link';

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
  
  const airDate = show.first_air_date || show.release_date;
  
  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div>
        <h2 className="text-2xl font-semibold text-white mb-4">Show Details</h2>
        <div className="space-y-3">
          {airDate && (
            <div>
              <span className="text-gray-400">
                {show.first_air_date ? 'First Air Date' : 'Release Date'}:
              </span>
              <span className="text-white ml-2">
                {new Date(airDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
            </div>
          )}
          
          {show.genres && show.genres.length > 0 && (
            <div>
              <span className="text-gray-400">Genres:</span>
              <span className="text-white ml-2">
                {show.genres.map((genre, index) => (
                  <span key={genre.id}>
                    <Link
                      href={`/browse?genre=${genre.id}`}
                      className="hover:text-accent transition-colors"
                    >
                      {genre.name}
                    </Link>
                    {index < show.genres!.length - 1 && ', '}
                  </span>
                ))}
              </span>
            </div>
          )}
          
          {show.created_by && show.created_by.length > 0 && (
            <div>
              <span className="text-gray-400">Created By:</span>
              <span className="text-white ml-2">
                {show.created_by.map((creator, index) => (
                  <span key={creator.id}>
                    <Link
                      href={`/person/${creator.id}`}
                      className="hover:text-accent transition-colors"
                    >
                      {creator.name}
                    </Link>
                    {index < show.created_by!.length - 1 && ', '}
                  </span>
                ))}
              </span>
            </div>
          )}
          
          {show.networks && show.networks.length > 0 && (
            <div>
              <span className="text-gray-400">Network:</span>
              <span className="text-white ml-2">
                {show.networks.map((network, index) => (
                  <span key={network.id}>
                    <Link
                      href={`/network/${network.id}`}
                      className="hover:text-accent transition-colors"
                    >
                      {network.name}
                    </Link>
                    {index < show.networks!.length - 1 && ', '}
                  </span>
                ))}
              </span>
            </div>
          )}
        </div>
      </div>
      
      <div>
        <h2 className="text-2xl font-semibold text-white mb-4">Production</h2>
        <div className="space-y-3">
          {show.status && (
            <div>
              <span className="text-gray-400">Status:</span>
              <span className="text-white ml-2">{show.status}</span>
            </div>
          )}
          
          {show.budget && show.budget > 0 && (
            <div>
              <span className="text-gray-400">Budget:</span>
              <span className="text-white ml-2">{formatCurrency(show.budget)}</span>
            </div>
          )}
          
          {show.revenue && show.revenue > 0 && (
            <div>
              <span className="text-gray-400">Revenue:</span>
              <span className="text-white ml-2">{formatCurrency(show.revenue)}</span>
            </div>
          )}
          
          {show.production_companies && show.production_companies.length > 0 && (
            <div>
              <span className="text-gray-400">Production Companies:</span>
              <span className="text-white ml-2">
                {show.production_companies.map((company, index) => (
                  <span key={company.id}>
                    <Link
                      href={`/company/${company.id}`}
                      className="hover:text-accent transition-colors"
                    >
                      {company.name}
                    </Link>
                    {index < show.production_companies!.length - 1 && ', '}
                  </span>
                ))}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}