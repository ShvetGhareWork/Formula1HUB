import Link from 'next/link';

export const metadata = {
  title: 'F1 Standings - 2024 Season | F1Hub',
  description: 'Complete 2024 Formula 1 World Championship standings for drivers and constructors.',
};

// 2024 F1 Season Final Standings
const driverStandings = [
  { position: 1, driver: 'Max Verstappen', nationality: 'Dutch', team: 'Red Bull Racing', points: 437, wins: 9 },
  { position: 2, driver: 'Lando Norris', nationality: 'British', team: 'McLaren', points: 374, wins: 4 },
  { position: 3, driver: 'Charles Leclerc', nationality: 'Monégasque', team: 'Ferrari', points: 356, wins: 3 },
  { position: 4, driver: 'Oscar Piastri', nationality: 'Australian', team: 'McLaren', points: 292, wins: 2 },
  { position: 5, driver: 'Carlos Sainz', nationality: 'Spanish', team: 'Ferrari', points: 290, wins: 2 },
  { position: 6, driver: 'George Russell', nationality: 'British', team: 'Mercedes', points: 245, wins: 2 },
  { position: 7, driver: 'Lewis Hamilton', nationality: 'British', team: 'Mercedes', points: 223, wins: 2 },
  { position: 8, driver: 'Sergio Perez', nationality: 'Mexican', team: 'Red Bull Racing', points: 152, wins: 0 },
  { position: 9, driver: 'Fernando Alonso', nationality: 'Spanish', team: 'Aston Martin', points: 70, wins: 0 },
  { position: 10, driver: 'Nico Hulkenberg', nationality: 'German', team: 'Haas F1 Team', points: 37, wins: 0 },
  { position: 11, driver: 'Yuki Tsunoda', nationality: 'Japanese', team: 'RB', points: 30, wins: 0 },
  { position: 12, driver: 'Pierre Gasly', nationality: 'French', team: 'Alpine', points: 26, wins: 0 },
  { position: 13, driver: 'Lance Stroll', nationality: 'Canadian', team: 'Aston Martin', points: 24, wins: 0 },
  { position: 14, driver: 'Esteban Ocon', nationality: 'French', team: 'Alpine', points: 23, wins: 0 },
  { position: 15, driver: 'Kevin Magnussen', nationality: 'Danish', team: 'Haas F1 Team', points: 16, wins: 0 },
];

const constructorStandings = [
  { position: 1, team: 'McLaren', nationality: 'British', points: 666, wins: 6 },
  { position: 2, team: 'Ferrari', nationality: 'Italian', points: 652, wins: 5 },
  { position: 3, team: 'Red Bull Racing', nationality: 'Austrian', points: 589, wins: 9 },
  { position: 4, team: 'Mercedes', nationality: 'German', points: 468, wins: 4 },
  { position: 5, team: 'Aston Martin', nationality: 'British', points: 94, wins: 0 },
  { position: 6, team: 'Alpine', nationality: 'French', points: 65, wins: 0 },
  { position: 7, team: 'Haas F1 Team', nationality: 'American', points: 54, wins: 0 },
  { position: 8, team: 'RB', nationality: 'Italian', points: 46, wins: 0 },
  { position: 9, team: 'Williams', nationality: 'British', points: 17, wins: 0 },
  { position: 10, team: 'Kick Sauber', nationality: 'Swiss', points: 0, wins: 0 },
];

export default function StandingsPage() {
  return (
    <div className="min-h-screen bg-f1-gray-dark">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-900 via-f1-gray-dark to-gray-900 py-12 border-b-2 border-f1-red">
        <div className="container-custom">
          <h1 className="text-5xl font-racing font-bold text-white mb-3">
            2024 F1 World Championship
          </h1>
          <p className="text-gray-400">Final Standings</p>
        </div>
      </div>

      <div className="container-custom py-12 space-y-12">
        {/* Driver Standings */}
        <div className="card p-8">
          <h2 className="text-3xl font-racing font-bold mb-6 flex items-center gap-3">
            <div className="w-1 h-8 bg-f1-red"></div>
            Driver Standings
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-f1-red">
                  <th className="text-left py-4 px-4 font-racing">Pos</th>
                  <th className="text-left py-4 px-4 font-racing">Driver</th>
                  <th className="text-left py-4 px-4 font-racing">Nationality</th>
                  <th className="text-left py-4 px-4 font-racing">Team</th>
                  <th className="text-center py-4 px-4 font-racing">Wins</th>
                  <th className="text-center py-4 px-4 font-racing">Points</th>
                </tr>
              </thead>
              <tbody>
                {driverStandings.map((standing, index) => (
                  <tr 
                    key={standing.position} 
                    className="border-b border-f1-gray-medium/30 hover:bg-f1-gray-medium/20 transition-colors"
                  >
                    <td className="py-4 px-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-racing font-bold ${
                        index === 0 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600 text-black' :
                        index === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-500 text-black' :
                        index === 2 ? 'bg-gradient-to-br from-orange-500 to-orange-700 text-white' :
                        'bg-f1-gray-medium text-gray-400'
                      }`}>
                        {standing.position}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="font-bold text-lg">{standing.driver}</div>
                    </td>
                    <td className="py-4 px-4 text-gray-400">{standing.nationality}</td>
                    <td className="py-4 px-4 text-gray-400">{standing.team}</td>
                    <td className="py-4 px-4 text-center">
                      <span className="font-mono font-semibold">{standing.wins}</span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="text-2xl font-racing font-bold text-f1-red">
                        {standing.points}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Constructor Standings */}
        <div className="card p-8">
          <h2 className="text-3xl font-racing font-bold mb-6 flex items-center gap-3">
            <div className="w-1 h-8 bg-f1-red"></div>
            Constructor Standings
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-f1-red">
                  <th className="text-left py-4 px-4 font-racing">Pos</th>
                  <th className="text-left py-4 px-4 font-racing">Team</th>
                  <th className="text-left py-4 px-4 font-racing">Nationality</th>
                  <th className="text-center py-4 px-4 font-racing">Wins</th>
                  <th className="text-center py-4 px-4 font-racing">Points</th>
                </tr>
              </thead>
              <tbody>
                {constructorStandings.map((standing, index) => (
                  <tr 
                    key={standing.position} 
                    className="border-b border-f1-gray-medium/30 hover:bg-f1-gray-medium/20 transition-colors"
                  >
                    <td className="py-4 px-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-racing font-bold ${
                        index === 0 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600 text-black' :
                        index === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-500 text-black' :
                        index === 2 ? 'bg-gradient-to-br from-orange-500 to-orange-700 text-white' :
                        'bg-f1-gray-medium text-gray-400'
                      }`}>
                        {standing.position}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="font-bold text-lg">{standing.team}</div>
                    </td>
                    <td className="py-4 px-4 text-gray-400">{standing.nationality}</td>
                    <td className="py-4 px-4 text-center">
                      <span className="font-mono font-semibold">{standing.wins}</span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="text-2xl font-racing font-bold text-f1-red">
                        {standing.points}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Championship Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="card p-8 border-2 border-yellow-500">
            <div className="text-center">
              <div className="text-6xl mb-4">👑</div>
              <h3 className="text-2xl font-racing font-bold mb-2">Drivers' Champion</h3>
              <div className="text-4xl font-racing font-bold text-yellow-500 mb-2">
                Max Verstappen
              </div>
              <p className="text-gray-400">Red Bull Racing</p>
              <div className="mt-4 text-5xl font-racing font-bold text-f1-red">
                437 pts
              </div>
            </div>
          </div>

          <div className="card p-8 border-2 border-yellow-500">
            <div className="text-center">
              <div className="text-6xl mb-4">🏆</div>
              <h3 className="text-2xl font-racing font-bold mb-2">Constructors' Champion</h3>
              <div className="text-4xl font-racing font-bold text-yellow-500 mb-2">
                McLaren
              </div>
              <p className="text-gray-400">British</p>
              <div className="mt-4 text-5xl font-racing font-bold text-f1-red">
                666 pts
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
