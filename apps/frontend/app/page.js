import Link from 'next/link';
import { getFlag } from '@/lib/getFlag';
import Image from 'next/image';

export const metadata = {
  title: 'F1Hub - Formula 1 Statistics & Analytics',
  description: 'Comprehensive Formula 1 statistics, race results, driver standings, and historical data from 1950 to present.',
};

// 2024 F1 Season Data (Hardcoded)
const stats = {
  totalRaces: 1100,
  totalDrivers: 857,
  totalConstructors: 213,
  totalCircuits: 77,
};

const latestRace = {
  name: '2024 Abu Dhabi Grand Prix',
  circuit: 'Yas Marina Circuit',
  date: '2024-12-08',
};

const latestResults = [
  { position: 1, driver: 'Lando Norris', team: 'McLaren', points: 25 },
  { position: 2, driver: 'Carlos Sainz', team: 'Ferrari', points: 18 },
  { position: 3, driver: 'Charles Leclerc', team: 'Ferrari', points: 15 },
  { position: 4, driver: 'Lewis Hamilton', team: 'Mercedes', points: 12 },
  { position: 5, driver: 'George Russell', team: 'Mercedes', points: 10 },
];

const driverStandings = [
  { position: 1, driver: 'Max Verstappen', team: 'Red Bull Racing', points: 437 },
  { position: 2, driver: 'Lando Norris', team: 'McLaren', points: 374 },
  { position: 3, driver: 'Charles Leclerc', team: 'Ferrari', points: 356 },
  { position: 4, driver: 'Oscar Piastri', team: 'McLaren', points: 292 },
  { position: 5, driver: 'Carlos Sainz', team: 'Ferrari', points: 290 },
];

const constructorStandings = [
  { position: 1, team: 'McLaren', points: 666 },
  { position: 2, team: 'Ferrari', points: 652 },
  { position: 3, team: 'Red Bull Racing', points: 589 },
  { position: 4, team: 'Mercedes', points: 468 },
  { position: 5, team: 'Aston Martin', points: 94 },
];

const upcomingRaces = [
  { name: '2025 Bahrain Grand Prix', date: '2025-03-02', country: 'Bahrain' },
  { name: '2025 Saudi Arabian Grand Prix', date: '2025-03-09', country: 'Saudi Arabia' },
  { name: '2025 Australian Grand Prix', date: '2025-03-16', country: 'Australia' },
  { name: '2025 Japanese Grand Prix', date: '2025-03-30', country: 'Japan' },
  { name: '2025 Chinese Grand Prix', date: '2025-04-20', country: 'China' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with F1 Background */}
      <section className="relative h-screen overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <Image
            src="/hero-bg.jpg"
            alt="F1 Racing"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-f1-gray-dark"></div>
          {/* Checkered Flag Pattern Overlay */}
          <div className="absolute inset-0 bg-checkered opacity-5"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 h-full flex items-center">
          <div className="container-custom">
            <div className="max-w-4xl">
              {/* Live Indicator */}
              <Link href="/live" className="inline-flex items-center gap-3 mb-6 px-6 py-3 bg-f1-red/20 border border-f1-red rounded-full hover:bg-f1-red/30 transition-all group">
                <div className="relative">
                  <div className="w-3 h-3 bg-f1-red rounded-full animate-pulse"></div>
                  <div className="absolute inset-0 w-3 h-3 bg-f1-red rounded-full animate-ping"></div>
                </div>
                <span className="text-white font-semibold">LIVE Dashboard Available</span>
                <Image src="/f1-icon.png" alt="F1" width={24} height={24} className="group-hover:scale-110 transition-transform" />
              </Link>

              {/* Main Title */}
              <h1 className="text-7xl md:text-9xl font-racing font-black mb-6 leading-none">
                <span className="block text-white">F1</span>
                <span className="block gradient-text">HUB</span>
              </h1>
              
              <p className="text-2xl md:text-3xl text-gray-300 mb-8 font-light">
                Your Ultimate Formula 1 Statistics & Analytics Platform
              </p>

              <div className="flex flex-wrap gap-4">
                <Link href="/drivers" className="btn btn-primary text-lg px-8 py-4">
                  Explore Drivers
                </Link>
                <Link href="/races" className="btn btn-outline text-lg px-8 py-4">
                  View Races
                </Link>
                <Link href="/fantasy" className="btn btn-outline text-lg px-8 py-4">
                  Fantasy F1
                </Link>
              </div>

              {/* Racing Stripe Decoration */}
              <div className="mt-12 flex gap-2">
                <div className="h-1 w-20 bg-f1-red"></div>
                <div className="h-1 w-12 bg-white"></div>
                <div className="h-1 w-8 bg-f1-red"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
          <div className="text-white text-sm">Scroll Down</div>
          <div className="w-6 h-10 border-2 border-white rounded-full mx-auto mt-2 flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16 bg-gradient-to-b from-f1-gray-dark to-black border-b border-f1-gray-medium">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <StatCard icon="🏁" value={stats.totalRaces} label="Total Races" />
            <StatCard icon="👤" value={stats.totalDrivers} label="Drivers" />
            <StatCard icon="🏎️" value={stats.totalConstructors} label="Constructors" />
            <StatCard icon="🗺️" value={stats.totalCircuits} label="Circuits" />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-black">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Latest Race Results */}
            <div className="lg:col-span-2">
              <div className="card p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-3xl font-racing font-bold flex items-center gap-3">
                    <div className="w-1 h-8 bg-f1-red"></div>
                    Latest Race Results
                  </h2>
                </div>

                <div className="mb-6 pb-6 border-b border-f1-gray-medium">
                  <h3 className="text-2xl font-semibold mb-2">{latestRace.name}</h3>
                  <p className="text-gray-400">
                    {latestRace.circuit} • {new Date(latestRace.date).toLocaleDateString()}
                  </p>
                </div>

                <div className="space-y-3">
                  {latestResults.map((result, index) => (
                    <div key={index} className="flex items-center justify-between p-4 rounded bg-f1-gray-medium/30 hover:bg-f1-gray-medium/50 transition-all">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded flex items-center justify-center font-bold text-lg ${
                          index === 0 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600 text-black' :
                          index === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-500 text-black' :
                          index === 2 ? 'bg-gradient-to-br from-orange-500 to-orange-700 text-white' :
                          'bg-f1-gray-dark text-gray-400'
                        }`}>
                          {result.position}
                        </div>
                        <div>
                          <div className="font-bold text-lg">{result.driver}</div>
                          <p className="text-sm text-gray-400">{result.team}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-mono text-xl font-bold text-f1-red">{result.points}</div>
                        <div className="text-xs text-gray-500">points</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Standings Sidebar */}
            <div className="space-y-8">
              {/* Driver Standings */}
              <div className="card p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-racing font-bold flex items-center gap-2">
                    <div className="w-1 h-6 bg-f1-red"></div>
                    Driver Standings
                  </h2>
                  <Link href="/standings" className="text-f1-red hover:underline text-sm">
                    View All →
                  </Link>
                </div>

                <div className="space-y-3">
                  {driverStandings.map((standing, index) => (
                    <div key={index} className="flex items-center justify-between hover:bg-f1-gray-medium/20 p-2 rounded transition-colors">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded flex items-center justify-center font-bold text-sm ${
                          index === 0 ? 'bg-yellow-500 text-black' :
                          index === 1 ? 'bg-gray-400 text-black' :
                          index === 2 ? 'bg-orange-600 text-white' :
                          'bg-f1-gray-medium text-gray-400'
                        }`}>
                          {standing.position}
                        </div>
                        <div>
                          <div className="font-semibold">{standing.driver}</div>
                          <div className="text-xs text-gray-500">{standing.team}</div>
                        </div>
                      </div>
                      <div className="font-mono font-bold text-f1-red">{standing.points}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Constructor Standings */}
              <div className="card p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-racing font-bold flex items-center gap-2">
                    <div className="w-1 h-6 bg-f1-red"></div>
                    Constructor Standings
                  </h2>
                  <Link href="/standings" className="text-f1-red hover:underline text-sm">
                    View All →
                  </Link>
                </div>

                <div className="space-y-3">
                  {constructorStandings.map((standing, index) => (
                    <div key={index} className="flex items-center justify-between hover:bg-f1-gray-medium/20 p-2 rounded transition-colors">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded flex items-center justify-center font-bold text-sm ${
                          index === 0 ? 'bg-yellow-500 text-black' :
                          index === 1 ? 'bg-gray-400 text-black' :
                          index === 2 ? 'bg-orange-600 text-white' :
                          'bg-f1-gray-medium text-gray-400'
                        }`}>
                          {standing.position}
                        </div>
                        <div className="font-semibold">{standing.team}</div>
                      </div>
                      <div className="font-mono font-bold text-f1-red">{standing.points}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Races */}
      <section className="py-16 bg-gradient-to-b from-black to-f1-gray-dark">
        <div className="container-custom">
          <h2 className="text-4xl font-racing font-bold mb-8 flex items-center gap-3">
            <div className="w-1 h-10 bg-f1-red"></div>
            Upcoming Races
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {upcomingRaces.map((race, index) => (
              <div key={index} className="card p-6 hover:scale-105 transition-transform">
                <div className="text-4xl mb-3">{getFlag(race.country)}</div>
                <h3 className="font-bold text-lg mb-2">{race.name}</h3>
                <p className="text-sm text-gray-400">{new Date(race.date).toLocaleDateString()}</p>
                <p className="text-xs text-gray-500 mt-1">{race.country}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function StatCard({ icon, value, label }) {
  return (
    <div className="card p-6 text-center hover:scale-105 transition-transform">
      <div className="text-5xl mb-3">{icon}</div>
      <div className="text-4xl font-racing font-bold text-f1-red mb-2">
        {value.toLocaleString()}
      </div>
      <div className="text-sm text-gray-400 uppercase tracking-wide">{label}</div>
    </div>
  );
}
