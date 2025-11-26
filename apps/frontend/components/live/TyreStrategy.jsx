'use client';

import { getTyreColor } from '@/lib/teamColors';

export default function TyreStrategy({ stints, loading }) {
  if (loading) {
    return (
      <div className="card p-4">
        <div className="animate-pulse">
          <div className="h-4 bg-f1-gray-light rounded w-24 mb-2"></div>
          <div className="h-20 bg-f1-gray-light rounded"></div>
        </div>
      </div>
    );
  }

  if (!stints || stints.length === 0) {
    return (
      <div className="card p-4">
        <div className="text-sm font-bold mb-2">Tyre Strategy</div>
        <p className="text-xs text-gray-400">No stint data available</p>
      </div>
    );
  }

  const currentStint = stints[stints.length - 1];

  return (
    <div className="card p-4">
      <div className="text-sm font-bold mb-3">Tyre Strategy</div>

      {/* Current Stint */}
      {currentStint && (
        <div className="mb-3 p-3 rounded bg-f1-gray-medium/30">
          <div className="text-xs text-gray-400 mb-1">Current Stint</div>
          <div className="flex items-center gap-2">
            <div 
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: getTyreColor(currentStint.compound) }}
            ></div>
            <span className="font-bold">{currentStint.compound || 'UNKNOWN'}</span>
            <span className="text-xs text-gray-400 ml-auto">
              Lap {currentStint.lap_start} - {currentStint.lap_end || 'Current'}
            </span>
          </div>
          {currentStint.tyre_age_at_start !== undefined && (
            <div className="text-xs text-gray-500 mt-1">
              Age: {currentStint.tyre_age_at_start} laps
            </div>
          )}
        </div>
      )}

      {/* Stint History */}
      <div className="space-y-1">
        {stints.slice().reverse().map((stint, index) => {
          const isCurrentStint = index === 0;
          
          return (
            <div 
              key={stint.stint_number}
              className={`flex items-center gap-2 p-2 rounded text-xs ${
                isCurrentStint ? 'bg-f1-gray-medium/50' : 'bg-f1-gray-medium/20'
              }`}
            >
              <div className="font-mono text-gray-500 w-6">#{stint.stint_number}</div>
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: getTyreColor(stint.compound) }}
              ></div>
              <div className="flex-1">
                <span className="font-semibold">{stint.compound || 'UNK'}</span>
              </div>
              <div className="text-gray-400 font-mono">
                L{stint.lap_start}-{stint.lap_end || '?'}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
