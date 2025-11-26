import { fetchAPI } from '@/lib/api';
import { fetchWikiImage } from '@/lib/fetchWikiImage';
import { getCachedImage, setCachedImage } from '@/lib/wikiCache';
import { getFlag } from '@/lib/getFlag';
import Link from 'next/link';
import CircuitSearch from '@/components/circuits/CircuitSearch';

export const metadata = {
  title: 'F1Hub - Circuits',
  description: 'Formula 1 Circuits',
};

async function getCircuitImage(name, country) {
  const cacheKey = `circuit_${name}`;
  const cached = getCachedImage(cacheKey);
  if (cached) return cached;

  // Try multiple search strategies
  const searchQueries = [
    `${name} circuit`,
    `${name} ${country}`,
    `${name} racing circuit`,
    name,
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

export default async function CircuitsPage({ searchParams }) {
  const search = searchParams?.search || '';
  const sort = searchParams?.sort || 'name';
  const order = searchParams?.order || 'asc';

  const data = await fetchAPI(`/circuits?limit=100&search=${search}&sort=${sort}&order=${order}`);
  const circuits = data.circuits || [];

  const circuitsWithImages = await Promise.all(
    circuits.map(async (circuit) => ({
      ...circuit,
      image: await getCircuitImage(circuit.name, circuit.country),
    }))
  );

  return (
    <div className="container-custom py-12">
      <h1 className="text-4xl font-display font-bold mb-8 gradient-text">F1 Circuits</h1>
      
      <CircuitSearch />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {circuitsWithImages.map((circuit) => {
          const flag = getFlag(circuit.country);
          
          return (
            <Link 
              href={`/circuits/${circuit.circuitId}`} 
              key={circuit.circuitId}
              className="card card-hover group block overflow-hidden"
            >
              <div className="h-48 bg-f1-gray-medium relative overflow-hidden">
                {circuit.image ? (
                  <img 
                    src={circuit.image} 
                    alt={circuit.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="absolute inset-0 bg-checkered opacity-10"></div>
                    <span className="text-4xl text-f1-gray-light font-display font-bold opacity-50 relative z-10">
                      {circuit.country.substring(0, 3).toUpperCase()}
                    </span>
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <h2 className="text-xl font-bold mb-2 group-hover:text-f1-red transition-colors">
                  {circuit.name}
                </h2>
                
                <div className="flex items-center gap-2 mb-4">
                  {flag && (
                    <img
                      src={flag}
                      alt={circuit.country}
                      className="w-5 h-4 rounded-sm"
                    />
                  )}
                  <p className="text-gray-400 text-sm">
                    {circuit.locality}, {circuit.country}
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm border-t border-f1-gray-medium pt-4">
                  <div>
                    <p className="text-gray-500">Length</p>
                    <p className="font-mono">{circuit.length ? `${circuit.length} km` : 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Turns</p>
                    <p className="font-mono">{circuit.turns || 'N/A'}</p>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
