'use client';

import useSWR from 'swr';
import Link from 'next/link';
import { fetcher } from '@/lib/api';

export default function FeaturedDrivers() {
  const { data, error, isLoading } = useSWR('/drivers?limit=6&sort=stats.totalWins&order=desc', fetcher);

  if (isLoading) {
    return (
      <section className="space-y-6">
        <h2 className="text-3xl font-display font-bold">Featured Drivers</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="card animate-pulse">
              <div className="h-24 bg-f1-gray-medium rounded mb-4"></div>
              <div className="h-6 bg-f1-gray-medium rounded w-3/4"></div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (error || !data?.data?.drivers) {
    return null;
  }

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-display font-bold racing-stripe pl-4">
          Featured Drivers
        </h2>
        <Link href="/drivers" className="text-f1-red hover:text-f1-red-light transition-colors">
          View All →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.data.drivers.map((driver) => (
          <Link
            key={driver.driverId}
            href={`/drivers/${driver.driverId}`}
            className="card-hover group"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-xl group-hover:text-f1-red transition-colors">
                    {driver.forename} {driver.surname}
                  </h3>
                  {driver.code && (
                    <p className="text-sm text-gray-400 font-mono">{driver.code}</p>
                  )}
                </div>
                {driver.number && (
                  <div className="w-12 h-12 bg-f1-red rounded-lg flex items-center justify-center font-bold text-xl">
                    {driver.number}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span className="px-2 py-1 bg-f1-gray-medium rounded">
                  {driver.nationality}
                </span>
                {driver.active && (
                  <span className="px-2 py-1 bg-green-600/20 text-green-400 rounded text-xs">
                    Active
                  </span>
                )}
              </div>

              {driver.stats && (
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-f1-gray-medium">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-f1-red">
                      {driver.stats.totalWins || 0}
                    </div>
                    <div className="text-xs text-gray-500">Wins</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-f1-red">
                      {driver.stats.totalPodiums || 0}
                    </div>
                    <div className="text-xs text-gray-500">Podiums</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-f1-red">
                      {driver.stats.totalChampionships || 0}
                    </div>
                    <div className="text-xs text-gray-500">Titles</div>
                  </div>
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
