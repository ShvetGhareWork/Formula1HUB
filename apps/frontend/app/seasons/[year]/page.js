import { fetchAPI } from '@/lib/api';
import Link from 'next/link';

export async function generateMetadata({ params }) {
  return {
    title: `${params.year} F1 Season - F1Hub`,
    description: `Formula 1 Season ${params.year} Summary`,
  };
}

export default async function SeasonDetailsPage({ params }) {
  // We don't have a direct "get season details" endpoint that returns summary stats easily
  // But we can fetch races for that season.
  // And maybe standings if we had them imported.
  // For now, list races.
  
  // Fetch races for this season
  // We need an endpoint for races by year. 
  // Existing /races endpoint might support filtering by year?
  // Let's check backend races route.
  // It supports ?year=...
  
  const racesData = await fetchAPI(`/races?year=${params.year}&limit=100`);
  const races = racesData.data?.races || [];

  return (
    <div className="container-custom py-6 sm:py-12 px-4 sm:px-6">
      <Link 
        href="/seasons" 
        className="text-gray-400 hover:text-white mb-6 sm:mb-8 inline-flex items-center gap-2 text-sm sm:text-base transition-colors"
      >
        <span>&larr;</span>
        <span>Back to Seasons</span>
      </Link>

      <div className="mb-8">
        <h1 className="text-4xl font-display font-bold text-white mb-2">{params.year} Season</h1>
        <p className="text-gray-400">{races.length} Races</p>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-f1-gray-medium text-gray-400 text-sm uppercase">
                <th className="p-4 font-semibold">Round</th>
                <th className="p-4 font-semibold">Race</th>
                <th className="p-4 font-semibold">Circuit</th>
                <th className="p-4 font-semibold">Date</th>
                <th className="p-4 font-semibold text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {races.map((race) => (
                <tr key={race.raceId} className="hover:bg-f1-gray-medium/30 transition-colors">
                  <td className="p-4 text-f1-red font-bold">{race.round}</td>
                  <td className="p-4 font-semibold text-white">{race.name}</td>
                  <td className="p-4 text-gray-300">{race.circuit?.name || '-'}</td>
                  <td className="p-4 text-gray-300">{new Date(race.date).toLocaleDateString()}</td>
                  <td className="p-4 text-right">
                    <Link 
                      href={`/races/${race.raceId}`}
                      className="text-f1-red hover:text-white text-sm font-bold"
                    >
                      View &rarr;
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
