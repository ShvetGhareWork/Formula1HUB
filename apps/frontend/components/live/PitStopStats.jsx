'use client';

export default function PitStopStats({ pitStops, stats, loading }) {
  if (loading) {
    return (
      <div className="card p-4">
        <div className="animate-pulse">
          <div className="h-4 bg-f1-gray-light rounded w-24 mb-2"></div>
          <div className="h-16 bg-f1-gray-light rounded"></div>
        </div>
      </div>
    );
  }

  if (!pitStops || pitStops.length === 0) {
    return (
      <div className="card p-4">
        <div className="text-sm font-bold mb-2">Pit Stops</div>
        <p className="text-xs text-gray-400">No pit stop data available</p>
      </div>
    );
  }

  return (
    <div className="card p-4">
      <div className="text-sm font-bold mb-3">Pit Stop Statistics</div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-2 mb-3">
        <div className="card-inner p-2 text-center">
          <div className="text-xs text-gray-400">Total</div>
          <div className="text-xl font-bold text-f1-red">{stats?.total_stops || 0}</div>
        </div>
        
        <div className="card-inner p-2 text-center">
          <div className="text-xs text-gray-400">Avg</div>
          <div className="text-sm font-bold font-mono">
            {stats?.average_duration ? `${stats.average_duration.toFixed(1)}s` : 'N/A'}
          </div>
        </div>

        <div className="card-inner p-2 text-center">
          <div className="text-xs text-gray-400">Fastest</div>
          <div className="text-sm font-bold font-mono text-green-500">
            {stats?.fastest_stop ? `${stats.fastest_stop.toFixed(1)}s` : 'N/A'}
          </div>
        </div>
      </div>

      {/* Pit Stop List */}
      <div className="space-y-1">
        <div className="text-xs text-gray-500 mb-1">Recent Stops</div>
        {pitStops.slice(-5).reverse().map((stop, index) => (
          <div 
            key={index}
            className="flex items-center justify-between p-2 rounded bg-f1-gray-medium/20 text-xs"
          >
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-yellow-500 text-black flex items-center justify-center font-bold text-xs">
                P
              </div>
              <span className="font-mono">Lap {stop.lap_number}</span>
            </div>
            <div className="font-mono font-bold">
              {stop.pit_duration ? `${stop.pit_duration.toFixed(1)}s` : 'N/A'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
