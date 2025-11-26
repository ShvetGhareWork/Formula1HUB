'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function DriverSearch() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();
  const [term, setTerm] = useState(searchParams.get('search') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || 'surname');
  const [order, setOrder] = useState(searchParams.get('order') || 'asc');

  // Debounce search
  useEffect(() => {
    const handler = setTimeout(() => {
      const params = new URLSearchParams(searchParams);
      if (term) {
        params.set('search', term);
      } else {
        params.delete('search');
      }
      
      // Sort params
      if (sort !== 'surname') {
        params.set('sort', sort);
      } else {
        params.delete('sort');
      }

      if (order !== 'asc') {
        params.set('order', order);
      } else {
        params.delete('order');
      }
      
      replace(`${pathname}?${params.toString()}`);
    }, 300);

    return () => clearTimeout(handler);
  }, [term, sort, order, pathname, replace, searchParams]);

  return (
    <div className="mb-8 flex flex-col md:flex-row gap-4">
      <div className="relative flex-grow max-w-md">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          type="text"
          className="input w-full pl-10"
          placeholder="Search drivers by name..."
          value={term}
          onChange={(e) => setTerm(e.target.value)}
        />
      </div>

      <div className="flex gap-2">
        <select 
          className="input w-40"
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            // Default to desc for stats, asc for name
            if (e.target.value !== 'surname' && e.target.value !== 'forename') {
              setOrder('desc');
            } else {
              setOrder('asc');
            }
          }}
        >
          <option value="surname">Name</option>
          <option value="raceStarts">Race Starts</option>
          <option value="raceWins">Wins</option>
          <option value="podiums">Podiums</option>
          <option value="polePositions">Poles</option>
          <option value="championships">Titles</option>
        </select>

        <button 
          className="btn btn-outline w-12 flex items-center justify-center"
          onClick={() => setOrder(order === 'asc' ? 'desc' : 'asc')}
          title={order === 'asc' ? 'Ascending' : 'Descending'}
        >
          {order === 'asc' ? '↑' : '↓'}
        </button>
      </div>
    </div>
  );
}
