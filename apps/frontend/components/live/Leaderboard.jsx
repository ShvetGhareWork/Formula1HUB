'use client';

import { getTeamColor } from '@/lib/teamColors';

export default function Leaderboard({ data, loading }) {
  if (loading) {
    return (
      <div className="card p-6">
        <h2 className="text-2xl font-bold mb-4">Live Leaderboard</h2>
        <div className="space-y-2">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="animate-pulse flex items-center gap-4 p-3 rounded bg-f1-gray-medium/30">
              <div className="w-8 h-8 bg-f1-gray-light rounded"></div>
              <div className="flex-1 h-4 bg-f1-gray-light rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="card p-6">
        <h2 className="text-2xl font-bold mb-4">Live Leaderboard</h2>
        <p className="text-gray-400 text-center py-8">No live data available</p>
      </div>
    );
  }

  return (
    <div className="card p-6">
      <h2 className="text-2xl font-bold mb-4">Live Leaderboard</h2>
      
      <div className="space-y-1">
        {data.map((driver, index) => {
          const teamColor = driver.team_color || getTeamColor(driver.team);
          const isLeader = driver.position === 1;
          const isPodium = driver.position <= 3;

          return (
            <div
              key={driver.driver_number}
              className={`flex items-center gap-3 p-3 rounded transition-all ${
                isPodium ? 'bg-f1-gray-medium/50' : 'bg-f1-gray-medium/20'
              } hover:bg-f1-gray-medium/70`}
              style={{
                borderLeft: `4px solid ${teamColor}`,
              }}
            >
              {/* Position */}
              <div className={`w-8 h-8 rounded flex items-center justify-center font-bold text-sm ${
                driver.position === 1 ? 'bg-yellow-500 text-black' :
                driver.position === 2 ? 'bg-gray-400 text-black' :
                driver.position === 3 ? 'bg-orange-600 text-white' :
                'bg-f1-gray-dark text-gray-400'
              }`}>
                {driver.position}
              </div>

              {/* Driver Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm">{driver.driver_code}</span>
                  <span className="text-xs text-gray-400 truncate">{driver.team}</span>
                </div>
              </div>

              {/* Gap/Interval */}
              <div className="text-right">
                {isLeader ? (
                  <div className="text-xs text-green-500 font-mono">LEADER</div>
                ) : (
                  <>
                    {driver.gap_to_leader && (
                      <div className="text-xs text-gray-400 font-mono">
                        +{typeof driver.gap_to_leader === 'number' 
                          ? driver.gap_to_leader.toFixed(3) 
                          : driver.gap_to_leader}
                      </div>
                    )}
                    {driver.interval && (
                      <div className="text-xs text-gray-500 font-mono">
                        +{typeof driver.interval === 'number' 
                          ? driver.interval.toFixed(3) 
                          : driver.interval}
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Pit Indicator */}
              {driver.is_pit && (
                <div className="text-xs bg-yellow-500 text-black px-2 py-1 rounded font-bold">
                  PIT
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
