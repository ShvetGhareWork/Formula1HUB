import { fetchAPI } from '@/lib/api';
import { fetchWikiImage } from '@/lib/fetchWikiImage';
import Link from 'next/link';
import BiographyLink from '../BiographyLink';

export async function generateMetadata({ params }) {
  const data = await fetchAPI(`/drivers/${params.id}`);
  const driver = data.data?.driver;
  
  if (!driver) return { title: 'Driver Not Found' };
  
  return {
    title: `${driver.forename} ${driver.surname} - F1Hub`,
    description: `Career statistics for ${driver.forename} ${driver.surname}`,
  };
}

export default async function DriverDetailsPage({ params }) {
  const data = await fetchAPI(`/drivers/${params.id}`);
  const driver = data.data?.driver;

  if (!driver) {
    return (
      <div className="container-custom py-12 text-center">
        <h1 className="text-2xl font-bold mb-4">Driver Not Found</h1>
        <Link href="/drivers" className="btn btn-primary">Back to Drivers</Link>
      </div>
    );
  }

  const fullName = `${driver.forename} ${driver.surname}`;
  const photo = await fetchWikiImage(fullName);

  const safeRender = (value) => {
    if (typeof value === 'object' && value !== null) {
      if (value instanceof Date) return value.toLocaleDateString();
      return JSON.stringify(value);
    }
    return value;
  };

  return (
    <div className="container-custom py-6 sm:py-12 px-4 sm:px-6">
      {/* Back Button */}
      <Link 
        href="/drivers" 
        className="text-gray-400 hover:text-white mb-6 sm:mb-8 inline-flex items-center gap-2 text-sm sm:text-base transition-colors"
      >
        <span>&larr;</span>
        <span>Back to Drivers</span>
      </Link>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mb-8 sm:mb-12">
        
        {/* Left Column: Photo & Key Info */}
        <div className="lg:col-span-1">
          <div className="bg-f1-gray-dark rounded-lg overflow-hidden shadow-lg border border-f1-gray-medium">
            {/* Driver Photo with Name Overlay */}
            <div className="h-64 sm:h-80 bg-f1-gray-medium relative">
              <img 
                src={photo || '/default-driver.png'} 
                alt={fullName}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4">
                <div className="flex items-end justify-between gap-3">
                  <h1 className="text-2xl sm:text-3xl font-display font-bold text-white leading-tight">
                    {fullName}
                  </h1>
                  {driver.number && (
                    <span className="text-3xl sm:text-4xl font-display font-bold text-f1-red flex-shrink-0">
                      {safeRender(driver.number)}
                    </span>
                  )}
                </div>
              </div>
            </div>
            
            {/* Key Information */}
            <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
              <div className="flex justify-between border-b border-gray-700 pb-2">
                <span className="text-gray-400 text-sm sm:text-base">Nationality</span>
                <span className="font-semibold text-sm sm:text-base">{safeRender(driver.nationality)}</span>
              </div>
              <div className="flex justify-between border-b border-gray-700 pb-2">
                <span className="text-gray-400 text-sm sm:text-base">Date of Birth</span>
                <span className="font-mono text-sm sm:text-base">
                  {driver.dob ? new Date(driver.dob).toLocaleDateString() : '-'}
                </span>
              </div>
              <div className="flex justify-between border-b border-gray-700 pb-2">
                <span className="text-gray-400 text-sm sm:text-base">Code</span>
                <span className="font-mono font-bold text-f1-red text-sm sm:text-base">
                  {safeRender(driver.code) || '-'}
                </span>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="text-gray-400 text-sm sm:text-base">More Info</span>
                <BiographyLink url={driver.url} />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Detailed Stats */}
        <div className="lg:col-span-2 space-y-6 sm:space-y-8">
          
          {/* Career Highlights - Responsive Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="card p-4 sm:p-5 text-center border-t-4 border-f1-red">
              <div className="text-2xl sm:text-3xl font-bold text-white mb-1">
                {safeRender(driver.championships) || 0}
              </div>
              <div className="text-xs text-gray-400 uppercase">Championships</div>
            </div>
            <div className="card p-4 sm:p-5 text-center border-t-4 border-f1-red">
              <div className="text-2xl sm:text-3xl font-bold text-white mb-1">
                {safeRender(driver.raceWins) || 0}
              </div>
              <div className="text-xs text-gray-400 uppercase">Wins</div>
            </div>
            <div className="card p-4 sm:p-5 text-center border-t-4 border-f1-red">
              <div className="text-2xl sm:text-3xl font-bold text-white mb-1">
                {safeRender(driver.podiums) || 0}
              </div>
              <div className="text-xs text-gray-400 uppercase">Podiums</div>
            </div>
            <div className="card p-4 sm:p-5 text-center border-t-4 border-f1-red">
              <div className="text-2xl sm:text-3xl font-bold text-white mb-1">
                {safeRender(driver.polePositions) || 0}
              </div>
              <div className="text-xs text-gray-400 uppercase">Poles</div>
            </div>
          </div>

          {/* Detailed Statistics */}
          <div className="card p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 border-l-4 border-f1-red pl-3">
              Career Statistics
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div className="flex justify-between items-center p-3 bg-f1-gray-medium/30 rounded">
                <span className="text-gray-400 text-sm">Seasons Active</span>
                <span className="font-semibold text-sm sm:text-base">{safeRender(driver.seasons) || '-'}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-f1-gray-medium/30 rounded">
                <span className="text-gray-400 text-sm">Years Active</span>
                <span className="font-semibold text-sm sm:text-base">{safeRender(driver.yearsActive) || '-'}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-f1-gray-medium/30 rounded">
                <span className="text-gray-400 text-sm">Race Entries</span>
                <span className="font-semibold text-sm sm:text-base">{safeRender(driver.raceEntries) || 0}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-f1-gray-medium/30 rounded">
                <span className="text-gray-400 text-sm">Race Starts</span>
                <span className="font-semibold text-sm sm:text-base">{safeRender(driver.raceStarts) || 0}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-f1-gray-medium/30 rounded">
                <span className="text-gray-400 text-sm">Fastest Laps</span>
                <span className="font-semibold text-sm sm:text-base">{safeRender(driver.fastestLaps) || 0}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-f1-gray-medium/30 rounded">
                <span className="text-gray-400 text-sm">Total Points</span>
                <span className="font-semibold text-sm sm:text-base">{safeRender(driver.points) || 0}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-f1-gray-medium/30 rounded">
                <span className="text-gray-400 text-sm">Points Per Entry</span>
                <span className="font-semibold text-sm sm:text-base">{safeRender(driver.pointsPerEntry) || '-'}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-f1-gray-medium/30 rounded">
                <span className="text-gray-400 text-sm">Decade</span>
                <span className="font-semibold text-sm sm:text-base">{safeRender(driver.decade) || '-'}</span>
              </div>
            </div>
          </div>

          {/* Performance Rates */}
          <div className="card p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 border-l-4 border-f1-red pl-3">
              Performance Rates
            </h2>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 text-center">
              <div className="p-3 bg-f1-gray-medium/30 rounded">
                <div className="text-base sm:text-lg font-bold text-f1-red">
                  {safeRender(driver.winRate) || '-'}
                </div>
                <div className="text-xs text-gray-500 mt-1">Win Rate</div>
              </div>
              <div className="p-3 bg-f1-gray-medium/30 rounded">
                <div className="text-base sm:text-lg font-bold text-white">
                  {safeRender(driver.podiumRate) || '-'}
                </div>
                <div className="text-xs text-gray-500 mt-1">Podium Rate</div>
              </div>
              <div className="p-3 bg-f1-gray-medium/30 rounded">
                <div className="text-base sm:text-lg font-bold text-white">
                  {safeRender(driver.poleRate) || '-'}
                </div>
                <div className="text-xs text-gray-500 mt-1">Pole Rate</div>
              </div>
              <div className="p-3 bg-f1-gray-medium/30 rounded">
                <div className="text-base sm:text-lg font-bold text-white">
                  {safeRender(driver.startRate) || '-'}
                </div>
                <div className="text-xs text-gray-500 mt-1">Start Rate</div>
              </div>
              <div className="p-3 bg-f1-gray-medium/30 rounded">
                <div className="text-base sm:text-lg font-bold text-white">
                  {safeRender(driver.fastestLapRate) || '-'}
                </div>
                <div className="text-xs text-gray-500 mt-1">Fastest Lap Rate</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
