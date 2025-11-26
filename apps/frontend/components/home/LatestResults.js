'use client';

import useSWR from 'swr';
import Link from 'next/link';
import { fetcher } from '@/lib/api';

export default function LatestResults() {
  const { data, error, isLoading } = useSWR('/seasons/2024', fetcher);

  if (isLoading) {
    return (
      <section className="space-y-6">
        <h2 className="text-3xl font-display font-bold">Latest Results</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="card animate-pulse">
              <div className="h-6 bg-f1-gray-medium rounded w-3/4 mb-4"></div>
              <div className="h-4 bg-f1-gray-medium rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (error || !data?.data?.races) {
    return null;
  }

  const latestRaces = data.data.races.slice(-3).reverse();

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-display font-bold racing-stripe pl-4">
          Latest Results
        </h2>
        <Link href="/seasons/2024" className="text-f1-red hover:text-f1-red-light transition-colors">
          View All →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {latestRaces.map((race) => (
          <Link
            key={race.raceId}
            href={`/races/${race.raceId}`}
            className="card-hover group"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-lg group-hover:text-f1-red transition-colors">
                    {race.name}
                  </h3>
                  <p className="text-sm text-gray-400">
                    Round {race.round} • {new Date(race.date).toLocaleDateString()}
                  </p>
                </div>
                <span className="text-xs bg-f1-red px-2 py-1 rounded">
                  {race.year}
                </span>
              </div>

              {race.circuit && (
                <div className="text-sm text-gray-400">
                  <p>{race.circuit.name}</p>
                  <p>{race.circuit.location}, {race.circuit.country}</p>
                </div>
              )}

              {race.summary?.winner && (
                <div className="pt-3 border-t border-f1-gray-medium">
                  <p className="text-xs text-gray-500">Winner</p>
                  <p className="font-semibold">{race.summary.winner.name}</p>
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
