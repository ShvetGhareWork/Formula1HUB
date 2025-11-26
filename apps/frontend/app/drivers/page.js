import { fetchAPI } from '@/lib/api';
import { fetchWikiImage } from '@/lib/fetchWikiImage';
import Link from 'next/link';
import DriverSearch from '@/components/drivers/DriverSearch';
import BiographyLink from './BiographyLink';
import styles from './drivers.module.css';

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'F1Hub - Drivers',
  description: 'Formula 1 Drivers Championship History',
};

export default async function DriversPage({ searchParams }) {
  const search = searchParams?.search || '';
  const sort = searchParams?.sort || 'surname';
  const order = searchParams?.order || 'asc';

  const data = await fetchAPI(`/drivers?limit=100&search=${search}&sort=${sort}&order=${order}`);
  const drivers = data.data?.drivers || [];

  const driversWithPhotos = await Promise.all(
    drivers.map(async (driver) => {
      const fullName = `${driver.forename} ${driver.surname}`;
      const wikipediaPhoto = await fetchWikiImage(fullName);

      return {
        ...driver,
        photo: wikipediaPhoto,
      };
    })
  );

  const safeRender = (value) => {
    if (typeof value === 'object' && value !== null) {
      return JSON.stringify(value);
    }
    return value;
  };

  return (
    <div className="container-custom py-12">
      <h1 className="text-4xl font-display font-bold mb-8 gradient-text">F1 Drivers</h1>

      <DriverSearch />

      {/* 3-column responsive grid */}
      <div className={styles.gridContainer}>
        {driversWithPhotos.map((driver) => (
          <div key={driver.driverId} className={`${styles.driverCard} group`}>
            <Link
              href={`/drivers/${driver.driverId}`}
              className="absolute inset-0 z-50"
              aria-label={`View profile of ${driver.forename} ${driver.surname}`}
            />

            {/* COMPACT VIEW - Always visible */}
            <div className={styles.compactContent}>
              {/* Driver Photo */}
              <div className="w-full h-64 overflow-hidden rounded-t-lg bg-f1-gray-dark">
                <img
                  src={driver.photo || '/default-driver.png'}
                  alt={`${driver.forename} ${driver.surname}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Basic Info */}
              <div className="p-4 text-center">
                <h2 className="text-xl font-bold mb-1 text-white group-hover:text-f1-red transition-colors">
                  {driver.forename} {driver.surname}
                </h2>
                <p className="text-gray-400 text-sm">{safeRender(driver.nationality)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
