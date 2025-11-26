import { openf1 } from '@/lib/openf1';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

/**
 * GET /api/live/weather
 * Returns current weather data
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionKey = searchParams.get('session_key');

    if (!sessionKey) {
      return NextResponse.json({ error: 'session_key is required' }, { status: 400 });
    }

    const weatherData = await openf1.getWeather(sessionKey);

    // Get latest weather reading
    const latestWeather = weatherData.length > 0
      ? weatherData.sort((a, b) => new Date(b.date) - new Date(a.date))[0]
      : null;

    if (!latestWeather) {
      return NextResponse.json({ error: 'No weather data available' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: {
        air_temperature: latestWeather.air_temperature,
        track_temperature: latestWeather.track_temperature,
        humidity: latestWeather.humidity,
        pressure: latestWeather.pressure,
        rainfall: latestWeather.rainfall,
        wind_direction: latestWeather.wind_direction,
        wind_speed: latestWeather.wind_speed,
        timestamp: latestWeather.date,
      },
      timestamp: new Date().toISOString(),
    }, {
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    });

  } catch (error) {
    console.error('Error fetching weather:', error);
    return NextResponse.json(
      { error: 'Failed to fetch weather', message: error.message },
      { status: 500 }
    );
  }
}
