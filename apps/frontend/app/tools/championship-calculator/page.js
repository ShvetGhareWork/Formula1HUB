'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ChampionshipCalculatorPage() {
  const [currentLeader, setCurrentLeader] = useState({ name: '', points: 0 });
  const [challenger, setChallenger] = useState({ name: '', points: 0 });
  const [racesRemaining, setRacesRemaining] = useState(5);
  const [includeSprintRaces, setIncludeSprintRaces] = useState(false);

  const pointsPerRace = 25;
  const pointsPerSprint = 8;
  const fastestLapPoint = 1;

  const calculateScenarios = () => {
    const maxPointsPerRace = pointsPerRace + fastestLapPoint;
    const maxPointsPerWeekend = includeSprintRaces 
      ? maxPointsPerRace + pointsPerSprint 
      : maxPointsPerRace;
    
    const maxPossiblePoints = racesRemaining * maxPointsPerWeekend;
    const pointsGap = currentLeader.points - challenger.points;
    const pointsNeeded = pointsGap + 1;

    const canWin = maxPossiblePoints >= pointsNeeded;
    const racesNeededToWin = canWin 
      ? Math.ceil(pointsNeeded / maxPointsPerWeekend)
      : null;

    return {
      maxPossiblePoints,
      pointsGap,
      pointsNeeded,
      canWin,
      racesNeededToWin,
      maxPointsPerWeekend
    };
  };

  const scenarios = currentLeader.points > 0 && challenger.points > 0 
    ? calculateScenarios() 
    : null;

  return (
    <div className="min-h-screen bg-f1-gray-dark">
      {/* Header */}
      <div className="bg-gradient-to-r from-f1-red to-red-700 py-12">
        <div className="container-custom">
          <h1 className="text-5xl font-racing font-bold text-white mb-3">
            Championship Calculator
          </h1>
          <p className="text-white/80">"What if" scenarios for title battles</p>
        </div>
      </div>

      <div className="container-custom py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="card p-8">
            <h2 className="text-2xl font-racing font-bold mb-6">Championship Scenario</h2>

            <div className="space-y-6">
              {/* Current Leader */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-400">
                  Current Leader
                </label>
                <input
                  type="text"
                  placeholder="Driver Name"
                  className="input mb-3"
                  value={currentLeader.name}
                  onChange={(e) => setCurrentLeader({ ...currentLeader, name: e.target.value })}
                />
                <input
                  type="number"
                  placeholder="Current Points"
                  className="input"
                  value={currentLeader.points || ''}
                  onChange={(e) => setCurrentLeader({ ...currentLeader, points: parseInt(e.target.value) || 0 })}
                />
              </div>

              {/* Challenger */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-400">
                  Challenger
                </label>
                <input
                  type="text"
                  placeholder="Driver Name"
                  className="input mb-3"
                  value={challenger.name}
                  onChange={(e) => setChallenger({ ...challenger, name: e.target.value })}
                />
                <input
                  type="number"
                  placeholder="Current Points"
                  className="input"
                  value={challenger.points || ''}
                  onChange={(e) => setChallenger({ ...challenger, points: parseInt(e.target.value) || 0 })}
                />
              </div>

              {/* Races Remaining */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-400">
                  Races Remaining
                </label>
                <input
                  type="number"
                  min="1"
                  max="24"
                  className="input"
                  value={racesRemaining}
                  onChange={(e) => setRacesRemaining(parseInt(e.target.value) || 1)}
                />
              </div>

              {/* Sprint Races */}
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="sprintRaces"
                  checked={includeSprintRaces}
                  onChange={(e) => setIncludeSprintRaces(e.target.checked)}
                  className="w-5 h-5 rounded border-f1-gray-light bg-f1-gray-medium text-f1-red focus:ring-f1-red"
                />
                <label htmlFor="sprintRaces" className="text-sm font-semibold cursor-pointer">
                  Include Sprint Races
                </label>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="card p-8">
            <h2 className="text-2xl font-racing font-bold mb-6">Calculation Results</h2>

            {scenarios ? (
              <div className="space-y-6">
                {/* Points Gap */}
                <div className="card-inner p-6">
                  <div className="text-sm text-gray-400 mb-2">Current Points Gap</div>
                  <div className="text-4xl font-racing text-f1-red">
                    {scenarios.pointsGap}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {currentLeader.name} leads {challenger.name}
                  </div>
                </div>

                {/* Can Win? */}
                <div className={`card-inner p-6 border-2 ${scenarios.canWin ? 'border-green-500' : 'border-red-500'}`}>
                  <div className="text-sm text-gray-400 mb-2">Championship Possible?</div>
                  <div className={`text-4xl font-racing ${scenarios.canWin ? 'text-green-500' : 'text-red-500'}`}>
                    {scenarios.canWin ? 'YES' : 'NO'}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {scenarios.canWin 
                      ? `${challenger.name} can still win the championship`
                      : `${challenger.name} cannot catch ${currentLeader.name}`
                    }
                  </div>
                </div>

                {/* Points Needed */}
                <div className="card-inner p-6">
                  <div className="text-sm text-gray-400 mb-2">Points Needed to Win</div>
                  <div className="text-4xl font-racing text-f1-red">
                    {scenarios.pointsNeeded}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {challenger.name} needs to outscore {currentLeader.name}
                  </div>
                </div>

                {/* Max Possible Points */}
                <div className="card-inner p-6">
                  <div className="text-sm text-gray-400 mb-2">Maximum Possible Points</div>
                  <div className="text-4xl font-racing text-f1-red">
                    {scenarios.maxPossiblePoints}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {racesRemaining} races × {scenarios.maxPointsPerWeekend} points
                  </div>
                </div>

                {scenarios.canWin && scenarios.racesNeededToWin && (
                  <div className="card-inner p-6 bg-green-500/10 border border-green-500/30">
                    <div className="text-sm text-gray-400 mb-2">Minimum Races to Win</div>
                    <div className="text-4xl font-racing text-green-500">
                      {scenarios.racesNeededToWin}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      If {challenger.name} wins all remaining races
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-400">
                <div className="text-6xl mb-4">🏆</div>
                <p>Enter driver details to calculate championship scenarios</p>
              </div>
            )}
          </div>
        </div>

        {/* Scenarios Table */}
        {scenarios && scenarios.canWin && (
          <div className="card p-8 mt-8">
            <h2 className="text-2xl font-racing font-bold mb-6">Possible Scenarios</h2>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-f1-gray-medium">
                    <th className="text-left py-3 px-4">Scenario</th>
                    <th className="text-center py-3 px-4">{challenger.name} Wins</th>
                    <th className="text-center py-3 px-4">{currentLeader.name} Finishes</th>
                    <th className="text-center py-3 px-4">Result</th>
                  </tr>
                </thead>
                <tbody>
                  {[...Array(Math.min(5, racesRemaining))].map((_, i) => (
                    <tr key={i} className="border-b border-f1-gray-medium/30 hover:bg-f1-gray-medium/20">
                      <td className="py-3 px-4">Scenario {i + 1}</td>
                      <td className="text-center py-3 px-4 font-racing text-f1-red">{i + 1}</td>
                      <td className="text-center py-3 px-4">2nd or lower</td>
                      <td className="text-center py-3 px-4">
                        <span className="px-3 py-1 bg-green-500/20 text-green-500 rounded-full text-sm">
                          {challenger.name} Wins
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
