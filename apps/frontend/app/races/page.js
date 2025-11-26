import { fetchAPI } from '@/lib/api';
import { fetchWikiImage } from '@/lib/fetchWikiImage';
import { getCachedImage, setCachedImage } from '@/lib/wikiCache';
import { getFlag } from '@/lib/getFlag';
import Link from 'next/link';
import RaceSearch from '@/components/races/RaceSearch';

export const metadata = {
  title: 'F1Hub - Races',
  description: 'Formula 1 Race Results',
};

async function getCircuitImage(circuitName, country) {
  const cacheKey = `circuit_${circuitName}`;
  const cached = getCachedImage(cacheKey);
  if (cached) return cached;

  const searchQueries = [
    `${circuitName} circuit`,
    `${circuitName} ${country}`,
    circuitName,
  ];

  for (const query of searchQueries) {
    const url = await fetchWikiImage(query);
    if (url) {
      setCachedImage(cacheKey, url);
      return url;
    }
  }

  return null;
}

export default async function RacesPage({ searchParams }) {
  const search = searchParams?.search || '';
  const year = searchParams?.year || '';

  const racesData = await fetchAPI(`/races?limit=100&search=${search}&year=${year}&sort=date&order=desc`);
  const races = racesData.data?.races || [];

  const racesWithImages = await Promise.all(
    races.map(async (race) => ({
      ...race,
      circuitImage: race.circuit ? await getCircuitImage(race.circuit.name, race.circuit.country) : null,
    }))
  );

  return (
    <div className="container-custom py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-display font-bold gradient-text">
          F1 Races {year && `(${year})`}
        </h1>
        <Link href="/seasons" className="btn btn-outline text-sm">
          View All Seasons
        </Link>
      </div>

      <RaceSearch />
      
      <div className="space-y-4">
        {racesWithImages.map((race) => {
          const flag = race.circuit ? getFlag(race.circuit.country) : null;
          const raceDate = race.date ? new Date(race.date).toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric' 
          }) : 'TBD';

          return (
            <Link 
              href={`/races/${race.raceId}`} 
              key={race.raceId}
              className="card card-hover block overflow-hidden"
            >
              <div className="flex flex-col md:flex-row">
                {/* Circuit Image */}
                <div className="md:w-48 h-48 md:h-auto bg-f1-gray-medium relative overflow-hidden flex-shrink-0">
                  {race.circuitImage ? (
                    <img 
                      src={race.circuitImage} 
                      alt={race.circuit?.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="absolute inset-0 bg-checkered opacity-10"></div>
                      <span className="text-4xl text-f1-gray-light font-display font-bold opacity-50 relative z-10">
                        {race.circuit?.country?.substring(0, 3).toUpperCase() || 'F1'}
                      </span>
                    </div>
                  )}
                </div>

                {/* Race Info */}
                <div className="flex-1 p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-f1-red/10 rounded-lg flex items-center justify-center text-f1-red font-bold text-xl flex-shrink-0">
                        R{race.round}
                      </div>
                      <div>
                        <h2 className="text-xl font-bold group-hover:text-f1-red transition-colors mb-1">
                          {race.name}
                        </h2>
                        <div className="flex items-center gap-2 text-gray-400 text-sm">
                          <span>{raceDate}</span>
                          {race.circuit && (
                            <>
                              <span>•</span>
                              {flag && (
                                <img
                                  src={flag}
                                  alt={race.circuit.country}
                                  className="w-5 h-4 rounded-sm"
                                />
                              )}
                              <span>{race.circuit.locality}, {race.circuit.country}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-f1-red flex-shrink-0">
                      →
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {racesWithImages.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400">No races found.</p>
        </div>
      )}
    </div>
  );
}
