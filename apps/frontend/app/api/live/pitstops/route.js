import { openf1 } from '@/lib/openf1';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

/**
 * GET /api/live/pitstops
 * Returns pit stop data
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionKey = searchParams.get('session_key');
    const driverNumber = searchParams.get('driver_number');

    if (!sessionKey) {
      return NextResponse.json({ error: 'session_key is required' }, { status: 400 });
    }

    const pitStops = await openf1.getPitStops(sessionKey, driverNumber);

    // Sort by lap number
    const sortedPitStops = pitStops.sort((a, b) => a.lap_number - b.lap_number);

    // Calculate stats
    const stats = {
      total_stops: sortedPitStops.length,
      average_duration: sortedPitStops.length > 0
        ? sortedPitStops.reduce((sum, stop) => sum + (stop.pit_duration || 0), 0) / sortedPitStops.length
        : 0,
      fastest_stop: sortedPitStops.length > 0
        ? Math.min(...sortedPitStops.map(s => s.pit_duration || Infinity))
        : null,
    };

    return NextResponse.json({
      success: true,
      data: {
        pit_stops: sortedPitStops,
        stats,
      },
      timestamp: new Date().toISOString(),
    }, {
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    });

  } catch (error) {
    console.error('Error fetching pit stops:', error);
    return NextResponse.json(
      { error: 'Failed to fetch pit stops', message: error.message },
      { status: 500 }
    );
  }
}
