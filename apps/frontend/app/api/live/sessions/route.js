import { openf1 } from '@/lib/openf1';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

/**
 * GET /api/live/sessions
 * Returns available sessions
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const year = searchParams.get('year');
    const country = searchParams.get('country_name');

    const params = {};
    if (year) params.year = year;
    if (country) params.country_name = country;

    const sessions = await openf1.getSessions(params);

    // Sort by date descending (latest first)
    const sortedSessions = sessions.sort((a, b) => 
      new Date(b.date_start) - new Date(a.date_start)
    );

    // Get latest session
    const latestSession = sortedSessions[0];

    return NextResponse.json({
      success: true,
      data: {
        sessions: sortedSessions.slice(0, 20), // Return latest 20
        latest: latestSession,
      },
      timestamp: new Date().toISOString(),
    }, {
      headers: {
        'Cache-Control': 'public, max-age=60', // Cache for 1 minute
      },
    });

  } catch (error) {
    console.error('Error fetching sessions:', error);
    return NextResponse.json(
      { error: 'Failed to fetch sessions', message: error.message },
      { status: 500 }
    );
  }
}
