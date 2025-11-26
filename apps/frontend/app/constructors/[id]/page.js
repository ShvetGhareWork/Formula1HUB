import { fetchAPI } from '@/lib/api';
import { fetchWikiImage } from '@/lib/fetchWikiImage';
import Link from 'next/link';
import BiographyLink from '../../drivers/BiographyLink';

export async function generateMetadata({ params }) {
  const data = await fetchAPI(`/constructors/${params.id}`);
  const constructor = data.data?.constructor;
  
  if (!constructor) return { title: 'Constructor Not Found' };
  
  return {
    title: `${constructor.name} - F1Hub`,
    description: `Team statistics for ${constructor.name}`,
  };
}

export default async function ConstructorDetailsPage({ params }) {
  const data = await fetchAPI(`/constructors/${params.id}`);
  const constructor = data.data?.constructor;

  if (!constructor) {
    return (
      <div className="container-custom py-12 text-center">
        <h1 className="text-2xl font-bold mb-4">Constructor Not Found</h1>
        <Link href="/constructors" className="btn btn-primary">Back to Constructors</Link>
      </div>
    );
  }

  const photo = await fetchWikiImage(constructor.name + ' F1 Team');

  return (
    <div className="container-custom py-6 sm:py-12 px-4 sm:px-6">
      <Link 
        href="/constructors" 
        className="text-gray-400 hover:text-white mb-6 sm:mb-8 inline-flex items-center gap-2 text-sm sm:text-base transition-colors"
      >
        <span>&larr;</span>
        <span>Back to Constructors</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mb-8 sm:mb-12">
        {/* Left Column: Logo/Photo & Info */}
        <div className="lg:col-span-1">
          <div className="bg-f1-gray-dark rounded-lg overflow-hidden shadow-lg border border-f1-gray-medium">
            <div className="h-64 sm:h-80 bg-white p-8 flex items-center justify-center relative">
               <img 
                 src={photo || '/default-team.png'} 
                 alt={constructor.name}
                 className="max-w-full max-h-full object-contain"
               />
            </div>
            
            <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
              <div className="flex justify-between border-b border-gray-700 pb-2">
                <span className="text-gray-400 text-sm sm:text-base">Nationality</span>
                <span className="font-semibold text-sm sm:text-base">{constructor.nationality}</span>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="text-gray-400 text-sm sm:text-base">More Info</span>
                <BiographyLink url={constructor.url} />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Detailed Stats */}
        <div className="lg:col-span-2 space-y-6 sm:space-y-8">
          
          {/* Highlights */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="card p-4 sm:p-5 text-center border-t-4 border-f1-red">
              <div className="text-2xl sm:text-3xl font-bold text-white mb-1">
                {constructor.stats?.totalChampionships || 0}
              </div>
              <div className="text-xs text-gray-400 uppercase">Titles</div>
            </div>
            <div className="card p-4 sm:p-5 text-center border-t-4 border-f1-red">
              <div className="text-2xl sm:text-3xl font-bold text-white mb-1">
                {constructor.stats?.totalWins || 0}
              </div>
              <div className="text-xs text-gray-400 uppercase">Wins</div>
            </div>
            <div className="card p-4 sm:p-5 text-center border-t-4 border-f1-red">
              <div className="text-2xl sm:text-3xl font-bold text-white mb-1">
                {constructor.stats?.totalPodiums || 0}
              </div>
              <div className="text-xs text-gray-400 uppercase">Podiums</div>
            </div>
            <div className="card p-4 sm:p-5 text-center border-t-4 border-f1-red">
              <div className="text-2xl sm:text-3xl font-bold text-white mb-1">
                {constructor.stats?.totalPoles || 0}
              </div>
              <div className="text-xs text-gray-400 uppercase">Poles</div>
            </div>
          </div>

          {/* Detailed Statistics */}
          <div className="card p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 border-l-4 border-f1-red pl-3">
              Team Statistics
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div className="flex justify-between items-center p-3 bg-f1-gray-medium/30 rounded">
                <span className="text-gray-400 text-sm">Total Races</span>
                <span className="font-semibold text-sm sm:text-base">{constructor.stats?.totalRaces || 0}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-f1-gray-medium/30 rounded">
                <span className="text-gray-400 text-sm">Total Points</span>
                <span className="font-semibold text-sm sm:text-base">{constructor.stats?.totalPoints || 0}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-f1-gray-medium/30 rounded">
                <span className="text-gray-400 text-sm">Fastest Laps</span>
                <span className="font-semibold text-sm sm:text-base">{constructor.stats?.totalFastestLaps || 0}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
