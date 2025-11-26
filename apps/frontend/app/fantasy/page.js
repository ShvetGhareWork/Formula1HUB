'use client';

import { useState } from 'react';
import Link from 'next/link';

// Fantasy F1 Driver Prices (in millions)
const drivers = [
  { id: 1, name: 'Max Verstappen', team: 'Red Bull Racing', price: 30.0, points: 0 },
  { id: 2, name: 'Sergio Perez', team: 'Red Bull Racing', price: 22.0, points: 0 },
  { id: 3, name: 'Lewis Hamilton', team: 'Mercedes', price: 28.0, points: 0 },
  { id: 4, name: 'George Russell', team: 'Mercedes', price: 24.0, points: 0 },
  { id: 5, name: 'Charles Leclerc', team: 'Ferrari', price: 26.0, points: 0 },
  { id: 6, name: 'Carlos Sainz', team: 'Ferrari', price: 23.0, points: 0 },
  { id: 7, name: 'Lando Norris', team: 'McLaren', price: 20.0, points: 0 },
  { id: 8, name: 'Oscar Piastri', team: 'McLaren', price: 16.0, points: 0 },
  { id: 9, name: 'Fernando Alonso', team: 'Aston Martin', price: 18.0, points: 0 },
  { id: 10, name: 'Lance Stroll', team: 'Aston Martin', price: 12.0, points: 0 },
];

const constructors = [
  { id: 1, name: 'Red Bull Racing', price: 32.0, points: 0 },
  { id: 2, name: 'Mercedes', price: 28.0, points: 0 },
  { id: 3, name: 'Ferrari', price: 26.0, points: 0 },
  { id: 4, name: 'McLaren', price: 20.0, points: 0 },
  { id: 5, name: 'Aston Martin', price: 16.0, points: 0 },
];

export default function FantasyF1Page() {
  const [selectedDrivers, setSelectedDrivers] = useState([]);
  const [selectedConstructor, setSelectedConstructor] = useState(null);
  const [teamName, setTeamName] = useState('');
  
  const totalBudget = 150.0; // Increased from 100M
  const maxDrivers = 5;

  const calculateSpent = () => {
    const driversSpent = selectedDrivers.reduce((sum, id) => {
      const driver = drivers.find(d => d.id === id);
      return sum + (driver?.price || 0);
    }, 0);
    
    const constructorSpent = selectedConstructor 
      ? constructors.find(c => c.id === selectedConstructor)?.price || 0
      : 0;
    
    return driversSpent + constructorSpent;
  };

  const remaining = totalBudget - calculateSpent();

  const toggleDriver = (driverId) => {
    if (selectedDrivers.includes(driverId)) {
      setSelectedDrivers(selectedDrivers.filter(id => id !== driverId));
    } else if (selectedDrivers.length < maxDrivers) {
      const driver = drivers.find(d => d.id === driverId);
      if (driver && driver.price <= remaining) {
        setSelectedDrivers([...selectedDrivers, driverId]);
      }
    }
  };

  const selectConstructor = (constructorId) => {
    const constructor = constructors.find(c => c.id === constructorId);
    if (constructor && constructor.price <= remaining + (selectedConstructor ? constructors.find(c => c.id === selectedConstructor)?.price || 0 : 0)) {
      setSelectedConstructor(constructorId);
    }
  };

  const isTeamValid = selectedDrivers.length === maxDrivers && selectedConstructor && teamName;

  return (
    <div className="min-h-screen bg-f1-gray-dark">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-900 via-f1-gray-dark to-gray-900 py-12 border-b-2 border-f1-red">
        <div className="container-custom">
          <h1 className="text-5xl font-racing font-bold text-white mb-3">
            Fantasy F1
          </h1>
          <p className="text-gray-400">Build your dream team within budget</p>
        </div>
      </div>

      <div className="container-custom py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Team Builder */}
          <div className="lg:col-span-2 space-y-6">
            {/* Team Name */}
            <div className="card p-6">
              <h2 className="text-2xl font-racing font-bold mb-4">Team Name</h2>
              <input
                type="text"
                placeholder="Enter your team name..."
                className="input"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                maxLength={30}
              />
            </div>

            {/* Driver Selection */}
            <div className="card p-6">
              <h2 className="text-2xl font-racing font-bold mb-4">
                Select Drivers ({selectedDrivers.length}/{maxDrivers})
              </h2>
              
              <div className="space-y-3">
                {drivers.map((driver) => {
                  const isSelected = selectedDrivers.includes(driver.id);
                  const canAfford = driver.price <= remaining || isSelected;
                  const canSelect = (selectedDrivers.length < maxDrivers || isSelected) && canAfford;

                  return (
                    <button
                      key={driver.id}
                      onClick={() => toggleDriver(driver.id)}
                      disabled={!canSelect}
                      className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                        isSelected
                          ? 'border-f1-red bg-f1-red/20'
                          : canSelect
                          ? 'border-f1-gray-medium hover:border-f1-red/50 hover:bg-f1-gray-medium/50'
                          : 'border-f1-gray-medium/30 opacity-50 cursor-not-allowed'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-bold text-lg">{driver.name}</div>
                          <div className="text-sm text-gray-400">{driver.team}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-racing text-f1-red">
                            ${driver.price}M
                          </div>
                          {isSelected && (
                            <div className="text-xs text-f1-red font-semibold">✓ Selected</div>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Constructor Selection */}
            <div className="card p-6">
              <h2 className="text-2xl font-racing font-bold mb-4">
                Select Constructor {selectedConstructor && '(1/1)'}
              </h2>
              
              <div className="space-y-3">
                {constructors.map((constructor) => {
                  const isSelected = selectedConstructor === constructor.id;
                  const currentConstructorPrice = selectedConstructor 
                    ? constructors.find(c => c.id === selectedConstructor)?.price || 0
                    : 0;
                  const canAfford = constructor.price <= remaining + (isSelected ? currentConstructorPrice : 0);

                  return (
                    <button
                      key={constructor.id}
                      onClick={() => selectConstructor(constructor.id)}
                      disabled={!canAfford}
                      className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                        isSelected
                          ? 'border-f1-red bg-f1-red/20'
                          : canAfford
                          ? 'border-f1-gray-medium hover:border-f1-red/50 hover:bg-f1-gray-medium/50'
                          : 'border-f1-gray-medium/30 opacity-50 cursor-not-allowed'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="font-bold text-lg">{constructor.name}</div>
                        <div className="text-right">
                          <div className="text-2xl font-racing text-f1-red">
                            ${constructor.price}M
                          </div>
                          {isSelected && (
                            <div className="text-xs text-f1-red font-semibold">✓ Selected</div>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Team Summary */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              <h2 className="text-2xl font-racing font-bold mb-6">Your Team</h2>

              {/* Budget */}
              <div className="mb-6 p-4 bg-f1-gray-medium/30 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-400">Budget</span>
                  <span className="text-2xl font-racing">${totalBudget}M</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-400">Spent</span>
                  <span className="text-2xl font-racing text-f1-red">
                    ${calculateSpent().toFixed(1)}M
                  </span>
                </div>
                <div className="h-2 bg-f1-gray-dark rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-f1-red transition-all"
                    style={{ width: `${(calculateSpent() / totalBudget) * 100}%` }}
                  ></div>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-gray-400">Remaining</span>
                  <span className={`text-xl font-racing ${remaining < 0 ? 'text-red-500' : 'text-green-500'}`}>
                    ${remaining.toFixed(1)}M
                  </span>
                </div>
              </div>

              {/* Selected Team */}
              <div className="space-y-4">
                {teamName && (
                  <div className="p-3 bg-f1-red/10 border border-f1-red rounded-lg">
                    <div className="text-xs text-gray-400">Team Name</div>
                    <div className="font-racing text-lg text-f1-red">{teamName}</div>
                  </div>
                )}

                <div>
                  <h3 className="font-bold mb-2">Drivers ({selectedDrivers.length}/{maxDrivers})</h3>
                  {selectedDrivers.length > 0 ? (
                    <div className="space-y-2">
                      {selectedDrivers.map(id => {
                        const driver = drivers.find(d => d.id === id);
                        return (
                          <div key={id} className="p-2 bg-f1-gray-medium/30 rounded text-sm">
                            <div className="font-semibold">{driver?.name}</div>
                            <div className="text-xs text-gray-400">${driver?.price}M</div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500">No drivers selected</p>
                  )}
                </div>

                <div>
                  <h3 className="font-bold mb-2">Constructor</h3>
                  {selectedConstructor ? (
                    <div className="p-2 bg-f1-gray-medium/30 rounded text-sm">
                      <div className="font-semibold">
                        {constructors.find(c => c.id === selectedConstructor)?.name}
                      </div>
                      <div className="text-xs text-gray-400">
                        ${constructors.find(c => c.id === selectedConstructor)?.price}M
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500">No constructor selected</p>
                  )}
                </div>
              </div>

              {/* Save Team Button */}
              <button
                disabled={!isTeamValid}
                className={`w-full mt-6 py-3 rounded-lg font-racing text-lg transition-all ${
                  isTeamValid
                    ? 'bg-f1-red hover:bg-f1-red-dark text-white'
                    : 'bg-f1-gray-medium text-gray-500 cursor-not-allowed'
                }`}
              >
                {isTeamValid ? 'Save Team' : 'Complete Your Team'}
              </button>

              {!isTeamValid && (
                <p className="text-xs text-gray-500 text-center mt-2">
                  Select {maxDrivers} drivers, 1 constructor, and enter a team name
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
