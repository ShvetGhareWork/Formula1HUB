import { fetchAPI } from '@/lib/api';
import Link from 'next/link';

export const metadata = {
  title: 'F1Hub - Seasons',
  description: 'Formula 1 World Championship Seasons',
};

export default async function SeasonsPage() {
  const data = await fetchAPI('/seasons');
  const seasons = data.data?.seasons || [];

  return (
    <div className="container-custom py-12">
      <h1 className="text-4xl font-display font-bold mb-8 gradient-text">F1 Seasons</h1>
      
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {seasons.map((season) => (
          <Link 
            key={season.year} 
            href={`/seasons/${season.year}`}
            className="card card-hover p-6 text-center group block"
          >
            <div className="text-3xl font-display font-bold text-white group-hover:text-f1-red transition-colors">
              {season.year}
            </div>
            <div className="text-xs text-gray-500 mt-2 uppercase tracking-wider">
              {season.races} Races
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
