'use client';

import { useState, useCallback } from 'react';
import { useLiveData } from '@/hooks/useLiveData';
import Leaderboard from '@/components/live/Leaderboard';
import TrackStatus from '@/components/live/TrackStatus';
import WeatherWidget from '@/components/live/WeatherWidget';
import SessionInfo from '@/components/live/SessionInfo';
import DriverSelector from '@/components/live/DriverSelector';
import PitStopStats from '@/components/live/PitStopStats';
import TyreStrategy from '@/components/live/TyreStrategy';

export default function LiveDashboard() {
  const [sessionKey, setSessionKey] = useState(null);
  const [selectedSession, setSelectedSession] = useState(null);
  const [selectedDriver, setSelectedDriver] = useState(null);

  // Fetch available sessions
  const fetchSessions = useCallback(async () => {
    const res = await fetch('/api/live/sessions');
    const json = await res.json();
    if (json.success && json.data.latest) {
      setSessionKey(json.data.latest.session_key);
      setSelectedSession(json.data.latest);
    }
    return json.data;
  }, []);

  const { data: sessionsData } = useLiveData(fetchSessions, 60000);

  // Fetch live positions
  const fetchPositions = useCallback(async () => {
    if (!sessionKey) return null;
    const res = await fetch(`/api/live/positions?session_key=${sessionKey}`);
    const json = await res.json();
    return json.success ? json.data : null;
  }, [sessionKey]);

  const { data: positions, loading: positionsLoading } = useLiveData(
    fetchPositions,
    2000,
    !!sessionKey
  );

  // Fetch weather
  const fetchWeather = useCallback(async () => {
    if (!sessionKey) return null;
    const res = await fetch(`/api/live/weather?session_key=${sessionKey}`);
    const json = await res.json();
    return json.success ? json.data : null;
  }, [sessionKey]);

  const { data: weather, loading: weatherLoading } = useLiveData(
    fetchWeather,
    5000,
    !!sessionKey
  );

  // Fetch track status
  const fetchTrackStatus = useCallback(async () => {
    if (!sessionKey) return null;
    const res = await fetch(`/api/live/track?session_key=${sessionKey}`);
    const json = await res.json();
    return json.success ? json.data : null;
  }, [sessionKey]);

  const { data: trackStatus, loading: trackLoading } = useLiveData(
    fetchTrackStatus,
    2000,
    !!sessionKey
  );

  // Derive drivers list from positions
  const drivers = positions?.map(p => ({
    driver_number: p.driver_number,
    first_name: p.driver_name?.split(' ')[0] || '',
    last_name: p.driver_name?.split(' ').slice(1).join(' ') || '',
    team_name: p.team,
  })) || [];

  // Fetch pit stops for selected driver
  const fetchPitStops = useCallback(async () => {
    if (!sessionKey || !selectedDriver) return null;
    const res = await fetch(`/api/live/pitstops?session_key=${sessionKey}&driver_number=${selectedDriver}`);
    const json = await res.json();
    return json.success ? json.data : null;
  }, [sessionKey, selectedDriver]);

  const { data: pitStopsData, loading: pitStopsLoading } = useLiveData(
    fetchPitStops,
    5000,
    !!(sessionKey && selectedDriver)
  );

  // Fetch stints for selected driver
  const fetchStints = useCallback(async () => {
    if (!sessionKey || !selectedDriver) return null;
    const res = await fetch(`/api/live/stints?session_key=${sessionKey}&driver_number=${selectedDriver}`);
    const json = await res.json();
    return json.success ? json.data : null;
  }, [sessionKey, selectedDriver]);

  const { data: stintsData, loading: stintsLoading } = useLiveData(
    fetchStints,
    5000,
    !!(sessionKey && selectedDriver)
  );

  return (
    <div className="min-h-screen bg-f1-gray-dark">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-900 via-f1-gray-dark to-gray-900 py-12 border-b-2 border-f1-red">
        <div className="container-custom">
          <h1 className="text-5xl font-racing font-bold text-white mb-3">
            🔴 Live F1 Dashboard
          </h1>
          <p className="text-gray-400">Real-time race data powered by OpenF1</p>
        </div>
      </div>

      <div className="container-custom py-8">
        {/* Top Info Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <SessionInfo session={selectedSession} />
          <TrackStatus data={trackStatus} loading={trackLoading} />
          <WeatherWidget data={weather} loading={weatherLoading} />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Leaderboard - Takes 2 columns */}
          <div className="lg:col-span-2">
            <Leaderboard data={positions} loading={positionsLoading} />
          </div>

          {/* Side Panel */}
          <div className="space-y-6">
            {/* Session Selector */}
            <div className="card p-4">
              <div className="text-sm font-bold mb-2">Select Session</div>
              {sessionsData?.sessions && (
                <select
                  className="input w-full text-sm"
                  value={sessionKey || ''}
                  onChange={(e) => {
                    const key = e.target.value;
                    setSessionKey(key);
                    const session = sessionsData.sessions.find(s => s.session_key === parseInt(key));
                    setSelectedSession(session);
                    setSelectedDriver(null);
                  }}
                >
                  {sessionsData.sessions.map((session) => (
                    <option key={session.session_key} value={session.session_key}>
                      {session.session_name} - {session.country_name} ({new Date(session.date_start).toLocaleDateString()})
                    </option>
                  ))}
                </select>
              )}
            </div>

            {/* Driver Selector */}
            <DriverSelector
              drivers={drivers}
              selectedDriver={selectedDriver}
              onSelect={setSelectedDriver}
              loading={positionsLoading}
            />

            {/* Info Card */}
            <div className="card p-4">
              <div className="text-sm font-bold mb-2">About Live Data</div>
              <p className="text-xs text-gray-400">
                This dashboard displays real-time F1 data from the OpenF1 API. Select a driver to view pit stops and tyre strategy.
              </p>
              <div className="mt-3 text-xs text-gray-500">
                <div>🟢 Positions: 2s refresh</div>
                <div>🌤️ Weather: 5s refresh</div>
                <div>🚦 Track Status: 2s refresh</div>
              </div>
            </div>
          </div>
        </div>

        {/* Driver Details Section */}
        {selectedDriver && (
          <div className="mt-6">
            <h2 className="text-3xl font-racing font-bold mb-6 flex items-center gap-3">
              <div className="w-1 h-8 bg-f1-red"></div>
              Driver #{selectedDriver} Statistics
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <PitStopStats
                pitStops={pitStopsData?.pit_stops || []}
                stats={pitStopsData?.stats}
                loading={pitStopsLoading}
              />

              <TyreStrategy
                stints={stintsData?.stints || []}
                loading={stintsLoading}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
