'use client';

import { useState, useEffect } from 'react';
import { fetchAPI } from '@/lib/api';
import Link from 'next/link';

export default function ConstructorComparisonPage() {
  const [constructors, setConstructors] = useState([]);
  const [selectedConstructors, setSelectedConstructors] = useState([]);
  const [comparisonData, setComparisonData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadConstructors();
  }, []);

  const loadConstructors = async () => {
    try {
      const data = await fetchAPI('/constructors?limit=100&sort=name');
      // Ensure we always set an array
      const constructorsList = Array.isArray(data.data) ? data.data : [];
      setConstructors(constructorsList);
    } catch (error) {
      console.error('Error loading constructors:', error);
      setConstructors([]); // Set empty array on error
    }
  };

  const handleConstructorSelect = (constructorId) => {
    if (selectedConstructors.includes(constructorId)) {
      setSelectedConstructors(selectedConstructors.filter(id => id !== constructorId));
    } else if (selectedConstructors.length < 4) {
      setSelectedConstructors([...selectedConstructors, constructorId]);
    }
  };

  const compareConstructors = async () => {
    if (selectedConstructors.length < 2) return;
    
    setLoading(true);
    try {
      const promises = selectedConstructors.map(constructorId => 
        fetchAPI(`/constructors/${constructorId}/stats`)
      );
      const results = await Promise.all(promises);
      setComparisonData(results.map(r => r.data));
    } catch (error) {
      console.error('Error comparing constructors:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedConstructors.length >= 2) {
      compareConstructors();
    } else {
      setComparisonData(null);
    }
  }, [selectedConstructors]);

  return (
    <div className="min-h-screen bg-f1-gray-dark">
      {/* Header */}
      <div className="bg-gradient-to-r from-f1-red to-red-700 py-12">
        <div className="container-custom">
          <h1 className="text-5xl font-display font-bold text-white mb-3">
            Constructor Comparison
          </h1>
          <p className="text-white/80">Compare up to 4 teams side-by-side</p>
        </div>
      </div>

      <div className="container-custom py-12">
        {/* Constructor Selection */}
        <div className="card p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">Select Constructors to Compare</h2>
          <p className="text-gray-400 mb-6">
            Choose 2-4 teams ({selectedConstructors.length} selected)
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-h-96 overflow-y-auto">
            {Array.isArray(constructors) && constructors.length > 0 ? (
              constructors.map((constructor) => {
                const isSelected = selectedConstructors.includes(constructor.constructorId);
                const canSelect = selectedConstructors.length < 4 || isSelected;

                return (
                  <button
                    key={constructor.constructorId}
                    onClick={() => handleConstructorSelect(constructor.constructorId)}
                    disabled={!canSelect}
                    className={`p-4 rounded-lg border-2 transition-all text-left ${
                      isSelected
                        ? 'border-f1-red bg-f1-red/20'
                        : canSelect
                        ? 'border-f1-gray-medium hover:border-f1-red/50 hover:bg-f1-gray-medium/50'
                        : 'border-f1-gray-medium opacity-50 cursor-not-allowed'
                    }`}
                  >
                    <div className="font-bold">{constructor.name}</div>
                    <div className="text-sm text-gray-400">{constructor.nationality}</div>
                    {isSelected && (
                      <div className="mt-2 text-xs text-f1-red font-semibold">
                        ✓ Selected
                      </div>
                    )}
                  </button>
                );
              })
            ) : (
              <div className="col-span-full text-center py-8 text-gray-400">
                Loading constructors...
              </div>
            )}
          </div>
        </div>

        {/* Comparison Results */}
        {loading && (
          <div className="card p-12 text-center">
            <div className="spinner w-12 h-12 mx-auto mb-4"></div>
            <p className="text-gray-400">Loading comparison data...</p>
          </div>
        )}

        {!loading && comparisonData && comparisonData.length >= 2 && (
          <div className="space-y-8">
            {/* Team Stats Comparison */}
            <div className="card p-6">
              <h2 className="text-2xl font-bold mb-6">Team Statistics</h2>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-f1-gray-medium">
                      <th className="text-left py-3 px-4">Statistic</th>
                      {comparisonData.map((team, index) => (
                        <th key={index} className="text-center py-3 px-4">
                          <div className="font-bold">{team.constructor?.name}</div>
                          <div className="text-xs text-gray-400 font-normal">{team.constructor?.nationality}</div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <StatRow label="Total Races" data={comparisonData} field="totalRaces" />
                    <StatRow label="Wins" data={comparisonData} field="wins" highlight />
                    <StatRow label="Podiums" data={comparisonData} field="podiums" />
                    <StatRow label="Pole Positions" data={comparisonData} field="poles" />
                    <StatRow label="Fastest Laps" data={comparisonData} field="fastestLaps" />
                    <StatRow label="Total Points" data={comparisonData} field="totalPoints" />
                    <StatRow label="Championships" data={comparisonData} field="championships" highlight />
                    <StatRow label="DNFs" data={comparisonData} field="dnfs" />
                  </tbody>
                </table>
              </div>
            </div>

            {/* Success Rate Comparison */}
            <div className="card p-6">
              <h2 className="text-2xl font-bold mb-6">Performance Metrics</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {comparisonData.map((team, index) => {
                  const winRate = team.totalRaces > 0 
                    ? ((team.wins / team.totalRaces) * 100).toFixed(1)
                    : 0;
                  const podiumRate = team.totalRaces > 0
                    ? ((team.podiums / team.totalRaces) * 100).toFixed(1)
                    : 0;

                  return (
                    <div key={index} className="card-inner p-6">
                      <h3 className="font-bold text-lg mb-4">
                        {team.constructor?.name}
                      </h3>
                      
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between mb-2">
                            <span className="text-sm text-gray-400">Win Rate</span>
                            <span className="font-bold text-f1-red">{winRate}%</span>
                          </div>
                          <div className="h-2 bg-f1-gray-dark rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-f1-red"
                              style={{ width: `${winRate}%` }}
                            ></div>
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between mb-2">
                            <span className="text-sm text-gray-400">Podium Rate</span>
                            <span className="font-bold">{podiumRate}%</span>
                          </div>
                          <div className="h-2 bg-f1-gray-dark rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-yellow-500 to-orange-500"
                              style={{ width: `${podiumRate}%` }}
                            ></div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-f1-gray-medium">
                          <div>
                            <div className="text-xs text-gray-400">Avg Points/Race</div>
                            <div className="text-xl font-bold">
                              {team.totalRaces > 0 
                                ? (team.totalPoints / team.totalRaces).toFixed(2)
                                : 0}
                            </div>
                          </div>
                          <div>
                            <div className="text-xs text-gray-400">Reliability</div>
                            <div className="text-xl font-bold">
                              {team.totalRaces > 0
                                ? (100 - (team.dnfs / team.totalRaces) * 100).toFixed(1)
                                : 0}%
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {!loading && selectedConstructors.length < 2 && (
          <div className="card p-12 text-center">
            <div className="text-6xl mb-4">🏆</div>
            <h3 className="text-2xl font-bold mb-2">Select Teams to Compare</h3>
            <p className="text-gray-400">
              Choose at least 2 constructors from the list above to see detailed comparisons
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function StatRow({ label, data, field, highlight = false }) {
  const values = data.map(d => d[field] || 0);
  const maxValue = Math.max(...values);

  return (
    <tr className="border-b border-f1-gray-medium/30 hover:bg-f1-gray-medium/20">
      <td className="py-3 px-4 font-semibold">{label}</td>
      {data.map((team, index) => {
        const value = team[field] || 0;
        const isMax = value === maxValue && maxValue > 0;

        return (
          <td key={index} className="text-center py-3 px-4">
            <span className={`font-mono font-bold ${
              isMax && highlight ? 'text-f1-red text-xl' : ''
            }`}>
              {value.toLocaleString()}
            </span>
          </td>
        );
      })}
    </tr>
  );
}
