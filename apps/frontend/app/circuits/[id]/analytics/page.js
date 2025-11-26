import { fetchAPI } from '@/lib/api';
import Link from 'next/link';

export const metadata = {
  title: 'Circuit Analytics - F1Hub',
  description: 'Detailed circuit analytics, track records, and historical statistics',
};

export default async function CircuitAnalyticsPage({ params }) {
  const circuitData = await fetchAPI(`/circuits/${params.id}`);
  const circuit = circuitData.data;

  if (!circuit) {
    return (
      <div className="container-custom py-12 text-center">
        <h1 className="text-2xl font-bold mb-4">Circuit Not Found</h1>
        <Link href="/circuits" className="btn btn-primary">Back to Circuits</Link>
      </div>
    );
  }

  // Fetch analytics data
  const analyticsData = await fetchAPI(`/circuits/${params.id}/analytics`);
  const analytics = analyticsData.data || {};

  return (
    <div className="min-h-screen bg-f1-gray-dark">
      {/* Header */}
      <div className="bg-gradient-to-r from-f1-red to-red-700 py-12">
        <div className="container-custom">
          <Link href={`/circuits/${params.id}`} className="text-white/80 hover:text-white mb-4 inline-flex items-center gap-2">
            <span>←</span> Back to Circuit
          </Link>
          <h1 className="text-5xl font-racing font-bold text-white mb-3">
            {circuit.name}
          </h1>
          <p className="text-white/80">{circuit.location}, {circuit.country}</p>
        </div>
      </div>

      <div className="container-custom py-12 space-y-8">
        {/* Track Characteristics */}
        <div className="card p-8">
          <h2 className="text-3xl font-racing font-bold mb-6 flex items-center gap-3">
            <div className="w-1 h-8 bg-f1-red"></div>
            Track Characteristics
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card-inner p-6 text-center">
              <div className="text-4xl mb-3">📏</div>
              <h3 className="font-bold text-lg mb-2">Circuit Length</h3>
              <div className="text-3xl font-racing text-f1-red">
                {analytics.length || 'N/A'}
              </div>
              <p className="text-sm text-gray-400">kilometers</p>
            </div>

            <div className="card-inner p-6 text-center">
              <div className="text-4xl mb-3">🔄</div>
              <h3 className="font-bold text-lg mb-2">Corners</h3>
              <div className="text-3xl font-racing text-f1-red">
                {analytics.corners || 'N/A'}
              </div>
              <p className="text-sm text-gray-400">total turns</p>
            </div>

            <div className="card-inner p-6 text-center">
              <div className="text-4xl mb-3">🔢</div>
              <h3 className="font-bold text-lg mb-2">Race Laps</h3>
              <div className="text-3xl font-racing text-f1-red">
                {analytics.laps || 'N/A'}
              </div>
              <p className="text-sm text-gray-400">typical race</p>
            </div>

            <div className="card-inner p-6 text-center">
              <div className="text-4xl mb-3">📍</div>
              <h3 className="font-bold text-lg mb-2">DRS Zones</h3>
              <div className="text-3xl font-racing text-f1-red">
                {analytics.drsZones || 'N/A'}
              </div>
              <p className="text-sm text-gray-400">zones</p>
            </div>
          </div>
        </div>

        {/* Lap Records */}
        <div className="card p-8">
          <h2 className="text-3xl font-racing font-bold mb-6 flex items-center gap-3">
            <div className="w-1 h-8 bg-f1-red"></div>
            Lap Records
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card-inner p-6">
              <div className="text-2xl mb-3">⚡</div>
              <h3 className="font-bold text-lg mb-4">Fastest Lap</h3>
              {analytics.fastestLap ? (
                <>
                  <div className="text-4xl font-racing text-f1-red mb-2">
                    {analytics.fastestLap.time}
                  </div>
                  <p className="text-gray-400">
                    {analytics.fastestLap.driver} ({analytics.fastestLap.year})
                  </p>
                </>
              ) : (
                <p className="text-gray-400">No data available</p>
              )}
            </div>

            <div className="card-inner p-6">
              <div className="text-2xl mb-3">🏎️</div>
              <h3 className="font-bold text-lg mb-4">Top Speed</h3>
              {analytics.topSpeed ? (
                <>
                  <div className="text-4xl font-racing text-f1-red mb-2">
                    {analytics.topSpeed.speed} km/h
                  </div>
                  <p className="text-gray-400">
                    {analytics.topSpeed.driver} ({analytics.topSpeed.year})
                  </p>
                </>
              ) : (
                <p className="text-gray-400">No data available</p>
              )}
            </div>
          </div>
        </div>

        {/* Historical Winners */}
        <div className="card p-8">
          <h2 className="text-3xl font-racing font-bold mb-6 flex items-center gap-3">
            <div className="w-1 h-8 bg-f1-red"></div>
            Most Successful Drivers
          </h2>

          <div className="space-y-4">
            {analytics.topDrivers && analytics.topDrivers.length > 0 ? (
              analytics.topDrivers.map((driver, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-f1-gray-medium/30 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-racing text-xl ${
                      index === 0 ? 'bg-yellow-500 text-black' :
                      index === 1 ? 'bg-gray-400 text-black' :
                      index === 2 ? 'bg-orange-600 text-white' :
                      'bg-f1-gray-light'
                    }`}>
                      {index + 1}
                    </div>
                    <div>
                      <div className="font-bold text-lg">{driver.name}</div>
                      <div className="text-sm text-gray-400">{driver.nationality}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-racing text-f1-red">{driver.wins}</div>
                    <div className="text-xs text-gray-400">wins</div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-400 text-center py-8">No historical data available</p>
            )}
          </div>
        </div>

        {/* Overtaking Statistics */}
        <div className="card p-8">
          <h2 className="text-3xl font-racing font-bold mb-6 flex items-center gap-3">
            <div className="w-1 h-8 bg-f1-red"></div>
            Circuit Statistics
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-f1-gray-medium/30 rounded-lg">
              <div className="text-5xl font-racing text-f1-red mb-2">
                {analytics.avgOvertakes || 'N/A'}
              </div>
              <p className="text-gray-400">Average Overtakes</p>
              <p className="text-xs text-gray-500 mt-1">per race</p>
            </div>

            <div className="text-center p-6 bg-f1-gray-medium/30 rounded-lg">
              <div className="text-5xl font-racing text-f1-red mb-2">
                {analytics.safetyCarRate || 'N/A'}%
              </div>
              <p className="text-gray-400">Safety Car Rate</p>
              <p className="text-xs text-gray-500 mt-1">historical average</p>
            </div>

            <div className="text-center p-6 bg-f1-gray-medium/30 rounded-lg">
              <div className="text-5xl font-racing text-f1-red mb-2">
                {analytics.poleWinRate || 'N/A'}%
              </div>
              <p className="text-gray-400">Pole to Win Rate</p>
              <p className="text-xs text-gray-500 mt-1">pole position advantage</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
