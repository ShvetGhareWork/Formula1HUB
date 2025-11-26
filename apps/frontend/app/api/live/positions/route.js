import { openf1 } from '@/lib/openf1';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

/**
 * GET /api/live/positions
 * Returns normalized driver positions/leaderboard
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionKey = searchParams.get('session_key');

    if (!sessionKey) {
      // Try to get latest session
      const latestSession = await openf1.getLatestSession();
      if (!latestSession) {
        return NextResponse.json({ error: 'No active session found' }, { status: 404 });
      }
      return NextResponse.json({ 
        error: 'No session_key provided',
        latestSession: {
          session_key: latestSession.session_key,
          session_name: latestSession.session_name,
          date_start: latestSession.date_start,
        }
      }, { status: 400 });
    }

    // Fetch positions, drivers, and intervals in parallel
    const [positions, drivers, intervals, laps] = await Promise.all([
      openf1.getPositions(sessionKey).catch(() => []),
      openf1.getDrivers(sessionKey).catch(() => []),
      openf1.getIntervals(sessionKey).catch(() => []),
      openf1.getLaps(sessionKey).catch(() => []),
    ]);

    // Create driver map
    const driverMap = new Map();
    drivers.forEach(driver => {
      driverMap.set(driver.driver_number, driver);
    });

    // Get latest position for each driver
    const latestPositions = new Map();
    positions.forEach(pos => {
      const existing = latestPositions.get(pos.driver_number);
      if (!existing || new Date(pos.date) > new Date(existing.date)) {
        latestPositions.set(pos.driver_number, pos);
      }
    });

    // Get latest interval for each driver
    const latestIntervals = new Map();
    intervals.forEach(interval => {
      const existing = latestIntervals.get(interval.driver_number);
      if (!existing || new Date(interval.date) > new Date(existing.date)) {
        latestIntervals.set(interval.driver_number, interval);
      }
    });

    // Get latest lap for each driver
    const latestLaps = new Map();
    laps.forEach(lap => {
      const existing = latestLaps.get(lap.driver_number);
      if (!existing || lap.lap_number > existing.lap_number) {
        latestLaps.set(lap.driver_number, lap);
      }
    });

    // Build normalized leaderboard
    const leaderboard = Array.from(latestPositions.values())
      .map(pos => {
        const driver = driverMap.get(pos.driver_number);
        const interval = latestIntervals.get(pos.driver_number);
        const lap = latestLaps.get(pos.driver_number);

        return {
          position: pos.position,
          driver_number: pos.driver_number,
          driver_name: driver ? `${driver.first_name} ${driver.last_name}` : `Driver ${pos.driver_number}`,
          driver_code: driver?.name_acronym || '???',
          team: driver?.team_name || 'Unknown',
          team_color: driver?.team_colour ? `#${driver.team_colour}` : '#FFFFFF',
          gap_to_leader: interval?.gap_to_leader || null,
          interval: interval?.interval || null,
          last_lap_time: lap?.lap_duration || null,
          is_pit: lap?.is_pit_out_lap || false,
        };
      })
      .sort((a, b) => a.position - b.position);

    return NextResponse.json({
      success: true,
      session_key: sessionKey,
      data: leaderboard,
      timestamp: new Date().toISOString(),
    }, {
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    });

  } catch (error) {
    console.error('Error fetching positions:', error);
    return NextResponse.json(
      { error: 'Failed to fetch positions', message: error.message },
      { status: 500 }
    );
  }
}
