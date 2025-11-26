import { openf1 } from '@/lib/openf1';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

/**
 * GET /api/live/track
 * Returns current track status
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionKey = searchParams.get('session_key');

    if (!sessionKey) {
      return NextResponse.json({ error: 'session_key is required' }, { status: 400 });
    }

    const trackStatus = await openf1.getTrackStatus(sessionKey);

    // Get latest track status
    const latestStatus = trackStatus.length > 0
      ? trackStatus.sort((a, b) => new Date(b.date) - new Date(a.date))[0]
      : null;

    return NextResponse.json({
      success: true,
      data: latestStatus || {
        status: '1', // Default to green
        message: 'No status data available',
      },
      timestamp: new Date().toISOString(),
    }, {
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    });

  } catch (error) {
    console.error('Error fetching track status:', error);
    return NextResponse.json(
      { error: 'Failed to fetch track status', message: error.message },
      { status: 500 }
    );
  }
}
