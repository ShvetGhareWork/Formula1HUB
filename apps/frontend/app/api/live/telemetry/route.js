import { openf1 } from '@/lib/openf1';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

/**
 * GET /api/live/telemetry
 * Returns car telemetry for a specific driver
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionKey = searchParams.get('session_key');
    const driverNumber = searchParams.get('driver_number');

    if (!sessionKey || !driverNumber) {
      return NextResponse.json({ 
        error: 'session_key and driver_number are required' 
      }, { status: 400 });
    }

    let telemetry = [];
    try {
      telemetry = await openf1.getTelemetry(sessionKey, driverNumber);
    } catch (apiError) {
      // Telemetry data might not be available for this session
      console.log(`Telemetry not available for session ${sessionKey}, driver ${driverNumber}`);
      return NextResponse.json({
        success: true,
        data: {
          current: null,
          history: [],
        },
        message: 'Telemetry data not available for this session',
        timestamp: new Date().toISOString(),
      }, {
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        },
      });
    }

    // Get latest 100 telemetry points for charts
    const latestTelemetry = telemetry
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 100)
      .reverse(); // Oldest to newest for charts

    // Get current (latest) telemetry
    const current = telemetry.length > 0 
      ? telemetry.sort((a, b) => new Date(b.date) - new Date(a.date))[0]
      : null;

    return NextResponse.json({
      success: true,
      data: {
        current: current ? {
          speed: current.speed,
          rpm: current.rpm,
          gear: current.n_gear,
          throttle: current.throttle,
          brake: current.brake,
          drs: current.drs,
          timestamp: current.date,
        } : null,
        history: latestTelemetry.map(t => ({
          speed: t.speed,
          throttle: t.throttle,
          brake: t.brake,
          timestamp: t.date,
        })),
      },
      timestamp: new Date().toISOString(),
    }, {
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    });

  } catch (error) {
    console.error('Error fetching telemetry:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to fetch telemetry', 
        message: error.message 
      },
      { status: 500 }
    );
  }
}
