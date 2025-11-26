import { fetchAPI } from '@/lib/api';
import Link from 'next/link';
import { getFlag } from '@/lib/getFlag';
import { getCachedImage, setCachedImage } from '@/lib/wikiCache';
import { fetchWikiImage } from '@/lib/fetchWikiImage';
import SkeletonCard from '@/components/SkeletonCard';
import ConstructorSearch from '@/components/constructors/ConstructorSearch';

export const metadata = {
  title: 'F1Hub - Constructors',
  description: 'Formula 1 Constructors Championship History',
};

async function getTeamImage(name) {
  const cacheKey = `constructor_${name}`;
  const cached = getCachedImage(cacheKey);
  if (cached) return cached;

  // Try direct logo URL first (fastest and most reliable)
  const { getConstructorLogoUrl, getConstructorWikiTitle } = await import('@/lib/constructorMapping');
  const directLogo = getConstructorLogoUrl(name);
  if (directLogo) {
    setCachedImage(cacheKey, directLogo);
    return directLogo;
  }

  // Get the proper Wikipedia article title
  const wikiTitle = getConstructorWikiTitle(name);

  // Try multiple search strategies for better results
  const searchQueries = [
    wikiTitle,
    `${wikiTitle} logo`,
    `${name} Formula One`,
    `${name} F1`,
    name,
  ];

  for (const query of searchQueries) {
    const url = await fetchWikiImage(query);
    if (url) {
      setCachedImage(cacheKey, url);
      return url;
    }
  }

  return null;
}

export default async function ConstructorsPage({ searchParams }) {
  const search = searchParams?.search || '';
  const sort = searchParams?.sort || 'name';
  const order = searchParams?.order || 'asc';

  const data = await fetchAPI(`/constructors?limit=100&search=${search}&sort=${sort}&order=${order}`);
  const constructors = data.data?.constructors || [];

  const constructorPromise = constructors.map(async (c) => ({
    ...c,
    photo: await getTeamImage(c.name),
  }));

  const constructorsWithPhotos = await Promise.all(constructorPromise);

  return (
    <div className="container-custom py-12">
      <h1 className="text-4xl font-display font-bold mb-8 gradient-text">
        F1 Constructors
      </h1>

      <ConstructorSearch />

      {/* Loading skeleton while data is fetched */}
      {constructorsWithPhotos.length === 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {constructorsWithPhotos.map((constructor) => {
          const flag = getFlag(constructor.nationality);

          return (
            <div
              key={constructor.constructorId}
              className="card card-hover group block relative overflow-hidden"
            >
              <Link
                href={`/constructors/${constructor.constructorId}`}
                className="absolute inset-0 z-50"
              />

              <div className="h-48 bg-white p-6 flex items-center justify-center">
                <img
                  src={constructor.photo || '/default-team.png'}
                  alt={constructor.name}
                  className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-4 text-center bg-f1-gray-dark">
                <h2 className="text-xl font-bold text-white group-hover:text-f1-red transition-colors">
                  {constructor.name}
                </h2>

                <div className="flex justify-center items-center gap-2 mt-1">
                  {flag && (
                    <img
                      src={flag}
                      alt={constructor.nationality}
                      className="w-5 h-4 rounded-sm"
                    />
                  )}
                  <p className="text-gray-400 text-sm">
                    {constructor.nationality}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
