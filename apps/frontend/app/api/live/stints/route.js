import { openf1 } from '@/lib/openf1';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

/**
 * GET /api/live/stints
 * Returns tyre stint data
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionKey = searchParams.get('session_key');
    const driverNumber = searchParams.get('driver_number');

    if (!sessionKey) {
      return NextResponse.json({ error: 'session_key is required' }, { status: 400 });
    }

    const stints = await openf1.getStints(sessionKey, driverNumber);

    // Sort by stint number
    const sortedStints = stints.sort((a, b) => a.stint_number - b.stint_number);

    // Get current stint (latest)
    const currentStint = sortedStints.length > 0 
      ? sortedStints[sortedStints.length - 1]
      : null;

    return NextResponse.json({
      success: true,
      data: {
        stints: sortedStints,
        current: currentStint,
      },
      timestamp: new Date().toISOString(),
    }, {
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    });

  } catch (error) {
    console.error('Error fetching stints:', error);
    return NextResponse.json(
      { error: 'Failed to fetch stints', message: error.message },
      { status: 500 }
    );
  }
}
