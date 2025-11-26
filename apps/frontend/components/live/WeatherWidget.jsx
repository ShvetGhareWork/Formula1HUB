'use client';

export default function WeatherWidget({ data, loading }) {
  if (loading) {
    return (
      <div className="card p-4">
        <div className="animate-pulse">
          <div className="h-4 bg-f1-gray-light rounded w-20 mb-2"></div>
          <div className="grid grid-cols-2 gap-2">
            <div className="h-8 bg-f1-gray-light rounded"></div>
            <div className="h-8 bg-f1-gray-light rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="card p-4">
        <div className="text-xs text-gray-400 mb-1">Weather</div>
        <p className="text-sm text-gray-500">No data</p>
      </div>
    );
  }

  return (
    <div className="card p-4">
      <div className="text-xs text-gray-400 mb-2">Weather Conditions</div>
      
      <div className="grid grid-cols-2 gap-3">
        {/* Air Temperature */}
        <div>
          <div className="text-xs text-gray-500">Air Temp</div>
          <div className="text-lg font-bold">
            {data.air_temperature ? `${data.air_temperature.toFixed(1)}°C` : 'N/A'}
          </div>
        </div>

        {/* Track Temperature */}
        <div>
          <div className="text-xs text-gray-500">Track Temp</div>
          <div className="text-lg font-bold">
            {data.track_temperature ? `${data.track_temperature.toFixed(1)}°C` : 'N/A'}
          </div>
        </div>

        {/* Humidity */}
        <div>
          <div className="text-xs text-gray-500">Humidity</div>
          <div className="text-sm font-mono">
            {data.humidity ? `${data.humidity.toFixed(0)}%` : 'N/A'}
          </div>
        </div>

        {/* Wind */}
        <div>
          <div className="text-xs text-gray-500">Wind</div>
          <div className="text-sm font-mono">
            {data.wind_speed ? `${data.wind_speed.toFixed(1)} m/s` : 'N/A'}
          </div>
        </div>
      </div>

      {/* Rainfall indicator */}
      {data.rainfall && (
        <div className="mt-2 text-xs text-blue-400 flex items-center gap-1">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          Rainfall Detected
        </div>
      )}
    </div>
  );
}
