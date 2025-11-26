'use client';

import { useState } from 'react';

export default function TelemetryPanel({ driverNumber, sessionKey }) {
  const [telemetry, setTelemetry] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch telemetry when driver is selected
  const fetchTelemetry = async () => {
    if (!driverNumber || !sessionKey) return;
    
    setLoading(true);
    try {
      const res = await fetch(`/api/live/telemetry?session_key=${sessionKey}&driver_number=${driverNumber}`);
      const json = await res.json();
      if (json.success) {
        setTelemetry(json.data);
      }
    } catch (error) {
      console.error('Error fetching telemetry:', error);
    } finally {
      setLoading(false);
    }
  };

  // Auto-fetch when driver changes
  useState(() => {
    fetchTelemetry();
    const interval = setInterval(fetchTelemetry, 1000); // Update every second
    return () => clearInterval(interval);
  }, [driverNumber, sessionKey]);

  if (!driverNumber) {
    return (
      <div className="card p-6">
        <h3 className="text-xl font-bold mb-4">Driver Telemetry</h3>
        <p className="text-gray-400 text-center py-8">Select a driver to view telemetry</p>
      </div>
    );
  }

  if (loading && !telemetry) {
    return (
      <div className="card p-6">
        <h3 className="text-xl font-bold mb-4">Driver Telemetry</h3>
        <div className="animate-pulse space-y-4">
          <div className="h-20 bg-f1-gray-light rounded"></div>
          <div className="h-20 bg-f1-gray-light rounded"></div>
        </div>
      </div>
    );
  }

  const current = telemetry?.current;

  return (
    <div className="card p-6">
      <h3 className="text-xl font-bold mb-4">Driver #{driverNumber} Telemetry</h3>

      {current ? (
        <div className="space-y-4">
          {/* Speed */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-gray-400">Speed</span>
              <span className="text-2xl font-bold font-mono">{current.speed || 0} km/h</span>
            </div>
            <div className="h-2 bg-f1-gray-dark rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-green-500 to-f1-red transition-all duration-300"
                style={{ width: `${Math.min((current.speed || 0) / 350 * 100, 100)}%` }}
              ></div>
            </div>
          </div>

          {/* Throttle & Brake */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-sm text-gray-400 mb-1">Throttle</div>
              <div className="h-16 bg-f1-gray-dark rounded relative overflow-hidden">
                <div 
                  className="absolute bottom-0 left-0 right-0 bg-green-500 transition-all duration-200"
                  style={{ height: `${(current.throttle || 0) * 100}%` }}
                ></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xl font-bold font-mono z-10">
                    {Math.round((current.throttle || 0) * 100)}%
                  </span>
                </div>
              </div>
            </div>

            <div>
              <div className="text-sm text-gray-400 mb-1">Brake</div>
              <div className="h-16 bg-f1-gray-dark rounded relative overflow-hidden">
                <div 
                  className="absolute bottom-0 left-0 right-0 bg-red-500 transition-all duration-200"
                  style={{ height: `${(current.brake || 0) * 100}%` }}
                ></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xl font-bold font-mono z-10">
                    {Math.round((current.brake || 0) * 100)}%
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Gear & RPM */}
          <div className="grid grid-cols-2 gap-4">
            <div className="card-inner p-3">
              <div className="text-xs text-gray-400 mb-1">Gear</div>
              <div className="text-3xl font-bold font-mono text-f1-red">
                {current.gear || 'N'}
              </div>
            </div>

            <div className="card-inner p-3">
              <div className="text-xs text-gray-400 mb-1">RPM</div>
              <div className="text-lg font-bold font-mono">
                {current.rpm ? `${Math.round(current.rpm)}` : 'N/A'}
              </div>
            </div>
          </div>

          {/* DRS */}
          {current.drs !== undefined && (
            <div className={`p-3 rounded text-center font-bold ${
              current.drs > 10 ? 'bg-green-500 text-black' : 'bg-f1-gray-dark text-gray-500'
            }`}>
              DRS {current.drs > 10 ? 'ACTIVE' : 'INACTIVE'}
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-8">
          <div className="text-gray-400 mb-2">📡 Telemetry Not Available</div>
          <p className="text-xs text-gray-500">
            Live telemetry data is only available during active race sessions.
            <br />
            Try selecting a recent race or qualifying session.
          </p>
        </div>
      )}
    </div>
  );
}
