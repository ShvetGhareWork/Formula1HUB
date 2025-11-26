import Link from 'next/link';

export const metadata = {
  title: 'F1 Records - All-Time Achievements | F1Hub',
  description: 'Explore Formula 1 all-time records, achievements, and milestones from drivers and constructors.',
};

// Real F1 Records (as of 2023)
const records = {
  driverRecords: {
    mostWins: { driver: 'Lewis Hamilton', count: 103, nationality: 'British' },
    mostPodiums: { driver: 'Lewis Hamilton', count: 197, nationality: 'British' },
    mostPoles: { driver: 'Lewis Hamilton', count: 104, nationality: 'British' },
    mostChampionships: { driver: 'Lewis Hamilton / Michael Schumacher', count: 7, nationality: 'British / German' },
    mostFastestLaps: { driver: 'Michael Schumacher', count: 77, nationality: 'German' },
    mostPoints: { driver: 'Lewis Hamilton', count: 4405.5, nationality: 'British' },
    mostRaces: { driver: 'Fernando Alonso', count: 370, nationality: 'Spanish' },
  },
  constructorRecords: {
    mostWins: { team: 'Ferrari', count: 243 },
    mostChampionships: { team: 'Ferrari', count: 16 },
    mostPodiums: { team: 'Ferrari', count: 806 },
    mostPoles: { team: 'Ferrari', count: 245 },
  },
  consecutiveRecords: {
    wins: { driver: 'Sebastian Vettel', count: 9, year: '2013' },
    poles: { driver: 'Sebastian Vettel', count: 8, year: '2011' },
    points: { driver: 'Lewis Hamilton', count: 33, year: '2019-2020' },
  },
  ageRecords: {
    youngestWinner: { driver: 'Max Verstappen', age: '18 years, 228 days', race: 'Spain 2016' },
    oldestWinner: { driver: 'Luigi Fagioli', age: '53 years, 22 days', race: 'France 1951' },
    youngestChampion: { driver: 'Sebastian Vettel', age: '23 years, 134 days', year: '2010' },
    oldestChampion: { driver: 'Juan Manuel Fangio', age: '46 years, 41 days', year: '1957' },
  },
  raceRecords: {
    totalRaces: 1100,
    longestRace: { race: 'Canada 2011', duration: '4h 04m 39s' },
    shortestRace: { race: 'Belgium 2021', duration: '3 laps (behind safety car)' },
  }
};

export default function RecordsPage() {
  return (
    <div className="min-h-screen bg-f1-gray-dark">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-900 via-f1-gray-dark to-gray-900 py-12 border-b-2 border-f1-red">
        <div className="container-custom">
          <h1 className="text-5xl font-racing font-bold text-white mb-3">
            🏆 F1 Records
          </h1>
          <p className="text-gray-400">All-Time Achievements & Milestones</p>
        </div>
      </div>

      <div className="container-custom py-12 space-y-8">
        {/* Driver Records */}
        <div className="card p-8">
          <h2 className="text-3xl font-racing font-bold mb-6 flex items-center gap-3">
            <div className="w-1 h-8 bg-f1-red"></div>
            Driver Records
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <RecordCard
              title="Most Wins"
              value={records.driverRecords.mostWins.count}
              holder={records.driverRecords.mostWins.driver}
              subtitle={records.driverRecords.mostWins.nationality}
              icon="🥇"
            />
            <RecordCard
              title="Most Podiums"
              value={records.driverRecords.mostPodiums.count}
              holder={records.driverRecords.mostPodiums.driver}
              subtitle={records.driverRecords.mostPodiums.nationality}
              icon="🏅"
            />
            <RecordCard
              title="Most Pole Positions"
              value={records.driverRecords.mostPoles.count}
              holder={records.driverRecords.mostPoles.driver}
              subtitle={records.driverRecords.mostPoles.nationality}
              icon="⚡"
            />
            <RecordCard
              title="Most Championships"
              value={records.driverRecords.mostChampionships.count}
              holder={records.driverRecords.mostChampionships.driver}
              subtitle={records.driverRecords.mostChampionships.nationality}
              icon="👑"
            />
            <RecordCard
              title="Most Fastest Laps"
              value={records.driverRecords.mostFastestLaps.count}
              holder={records.driverRecords.mostFastestLaps.driver}
              subtitle={records.driverRecords.mostFastestLaps.nationality}
              icon="🏎️"
            />
            <RecordCard
              title="Most Points"
              value={records.driverRecords.mostPoints.count}
              holder={records.driverRecords.mostPoints.driver}
              subtitle={records.driverRecords.mostPoints.nationality}
              icon="💯"
            />
          </div>
        </div>

        {/* Constructor Records */}
        <div className="card p-8">
          <h2 className="text-3xl font-racing font-bold mb-6 flex items-center gap-3">
            <div className="w-1 h-8 bg-f1-red"></div>
            Constructor Records
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <RecordCard
              title="Most Wins"
              value={records.constructorRecords.mostWins.count}
              holder={records.constructorRecords.mostWins.team}
              icon="🏆"
            />
            <RecordCard
              title="Most Championships"
              value={records.constructorRecords.mostChampionships.count}
              holder={records.constructorRecords.mostChampionships.team}
              icon="👑"
            />
            <RecordCard
              title="Most Podiums"
              value={records.constructorRecords.mostPodiums.count}
              holder={records.constructorRecords.mostPodiums.team}
              icon="🥈"
            />
            <RecordCard
              title="Most Poles"
              value={records.constructorRecords.mostPoles.count}
              holder={records.constructorRecords.mostPoles.team}
              icon="⚡"
            />
          </div>
        </div>

        {/* Consecutive Records */}
        <div className="card p-8">
          <h2 className="text-3xl font-racing font-bold mb-6 flex items-center gap-3">
            <div className="w-1 h-8 bg-f1-red"></div>
            Consecutive Records
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card-inner p-6 text-center hover:scale-105 transition-transform">
              <div className="text-4xl mb-3">🔥</div>
              <h3 className="font-bold mb-2">Consecutive Wins</h3>
              <div className="text-4xl font-racing text-f1-red mb-2">
                {records.consecutiveRecords.wins.count}
              </div>
              <p className="text-sm text-gray-400">{records.consecutiveRecords.wins.driver}</p>
              <p className="text-xs text-gray-500">{records.consecutiveRecords.wins.year}</p>
            </div>

            <div className="card-inner p-6 text-center hover:scale-105 transition-transform">
              <div className="text-4xl mb-3">🎯</div>
              <h3 className="font-bold mb-2">Consecutive Poles</h3>
              <div className="text-4xl font-racing text-f1-red mb-2">
                {records.consecutiveRecords.poles.count}
              </div>
              <p className="text-sm text-gray-400">{records.consecutiveRecords.poles.driver}</p>
              <p className="text-xs text-gray-500">{records.consecutiveRecords.poles.year}</p>
            </div>

            <div className="card-inner p-6 text-center hover:scale-105 transition-transform">
              <div className="text-4xl mb-3">📊</div>
              <h3 className="font-bold mb-2">Consecutive Points Finishes</h3>
              <div className="text-4xl font-racing text-f1-red mb-2">
                {records.consecutiveRecords.points.count}
              </div>
              <p className="text-sm text-gray-400">{records.consecutiveRecords.points.driver}</p>
              <p className="text-xs text-gray-500">{records.consecutiveRecords.points.year}</p>
            </div>
          </div>
        </div>

        {/* Age Records */}
        <div className="card p-8">
          <h2 className="text-3xl font-racing font-bold mb-6 flex items-center gap-3">
            <div className="w-1 h-8 bg-f1-red"></div>
            Age Records
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card-inner p-6">
              <div className="text-4xl mb-3">👶</div>
              <h3 className="font-bold text-lg mb-2">Youngest Race Winner</h3>
              <div className="text-2xl font-racing text-f1-red mb-2">
                {records.ageRecords.youngestWinner.driver}
              </div>
              <p className="text-gray-400 mb-1">{records.ageRecords.youngestWinner.age}</p>
              <p className="text-sm text-gray-500">{records.ageRecords.youngestWinner.race}</p>
            </div>

            <div className="card-inner p-6">
              <div className="text-4xl mb-3">👴</div>
              <h3 className="font-bold text-lg mb-2">Oldest Race Winner</h3>
              <div className="text-2xl font-racing text-f1-red mb-2">
                {records.ageRecords.oldestWinner.driver}
              </div>
              <p className="text-gray-400 mb-1">{records.ageRecords.oldestWinner.age}</p>
              <p className="text-sm text-gray-500">{records.ageRecords.oldestWinner.race}</p>
            </div>

            <div className="card-inner p-6">
              <div className="text-4xl mb-3">🏆</div>
              <h3 className="font-bold text-lg mb-2">Youngest World Champion</h3>
              <div className="text-2xl font-racing text-f1-red mb-2">
                {records.ageRecords.youngestChampion.driver}
              </div>
              <p className="text-gray-400 mb-1">{records.ageRecords.youngestChampion.age}</p>
              <p className="text-sm text-gray-500">{records.ageRecords.youngestChampion.year}</p>
            </div>

            <div className="card-inner p-6">
              <div className="text-4xl mb-3">👑</div>
              <h3 className="font-bold text-lg mb-2">Oldest World Champion</h3>
              <div className="text-2xl font-racing text-f1-red mb-2">
                {records.ageRecords.oldestChampion.driver}
              </div>
              <p className="text-gray-400 mb-1">{records.ageRecords.oldestChampion.age}</p>
              <p className="text-sm text-gray-500">{records.ageRecords.oldestChampion.year}</p>
            </div>
          </div>
        </div>

        {/* Race Records */}
        <div className="card p-8">
          <h2 className="text-3xl font-racing font-bold mb-6 flex items-center gap-3">
            <div className="w-1 h-8 bg-f1-red"></div>
            Race Records
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card-inner p-6 text-center">
              <div className="text-4xl mb-3">🏁</div>
              <h3 className="font-bold mb-2">Total F1 Races</h3>
              <div className="text-5xl font-racing text-f1-red mb-2">
                {records.raceRecords.totalRaces}+
              </div>
              <p className="text-sm text-gray-400">Since 1950</p>
            </div>

            <div className="card-inner p-6 text-center">
              <div className="text-4xl mb-3">⏱️</div>
              <h3 className="font-bold mb-2">Longest Race</h3>
              <div className="text-3xl font-racing text-f1-red mb-2">
                {records.raceRecords.longestRace.duration}
              </div>
              <p className="text-sm text-gray-400">{records.raceRecords.longestRace.race}</p>
            </div>

            <div className="card-inner p-6 text-center">
              <div className="text-4xl mb-3">⚡</div>
              <h3 className="font-bold mb-2">Shortest Race</h3>
              <div className="text-2xl font-racing text-f1-red mb-2">
                {records.raceRecords.shortestRace.duration}
              </div>
              <p className="text-sm text-gray-400">{records.raceRecords.shortestRace.race}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RecordCard({ title, value, holder, subtitle, icon }) {
  return (
    <div className="card-inner p-6 hover:scale-105 transition-transform">
      <div className="text-4xl mb-3">{icon}</div>
      <h3 className="font-bold text-lg mb-2">{title}</h3>
      <div className="text-4xl font-racing text-f1-red mb-2">
        {typeof value === 'number' ? value.toLocaleString() : value}
      </div>
      <p className="text-gray-400 text-sm font-semibold">{holder}</p>
      {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
    </div>
  );
}
