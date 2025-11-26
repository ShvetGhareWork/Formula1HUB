// OpenF1 API Base URL
const OPENF1_BASE_URL = 'https://api.openf1.org/v1';

/**
 * OpenF1 API Client
 * Provides methods to fetch live F1 data
 */
class OpenF1Client {
  constructor(baseURL = OPENF1_BASE_URL) {
    this.baseURL = baseURL;
  }

  /**
   * Generic fetch method with error handling
   */
  async fetch(endpoint, params = {}) {
    const url = new URL(`${this.baseURL}${endpoint}`);
    
    // Add query parameters
    Object.keys(params).forEach(key => {
      if (params[key] !== undefined && params[key] !== null) {
        url.searchParams.append(key, params[key]);
      }
    });

    try {
      const response = await fetch(url.toString(), {
        headers: {
          'Accept': 'application/json',
        },
        // Don't cache in production for live data
        cache: 'no-store',
      });

      if (!response.ok) {
        throw new Error(`OpenF1 API error: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`Error fetching ${endpoint}:`, error);
      throw error;
    }
  }

  /**
   * Get current session info
   */
  async getSessions(params = {}) {
    return this.fetch('/sessions', params);
  }

  /**
   * Get latest session
   */
  async getLatestSession() {
    const sessions = await this.getSessions({});
    return sessions.sort((a, b) => new Date(b.date_start) - new Date(a.date_start))[0];
  }

  /**
   * Get driver positions
   */
  async getPositions(sessionKey, driverNumber = null) {
    const params = { session_key: sessionKey };
    if (driverNumber) params.driver_number = driverNumber;
    return this.fetch('/position', params);
  }

  /**
   * Get driver information
   */
  async getDrivers(sessionKey = null) {
    const params = {};
    if (sessionKey) params.session_key = sessionKey;
    return this.fetch('/drivers', params);
  }

  /**
   * Get lap times
   */
  async getLaps(sessionKey, driverNumber = null) {
    const params = { session_key: sessionKey };
    if (driverNumber) params.driver_number = driverNumber;
    return this.fetch('/laps', params);
  }

  /**
   * Get tyre stints
   */
  async getStints(sessionKey, driverNumber = null) {
    const params = { session_key: sessionKey };
    if (driverNumber) params.driver_number = driverNumber;
    return this.fetch('/stints', params);
  }

  /**
   * Get weather data
   */
  async getWeather(sessionKey) {
    return this.fetch('/weather', { session_key: sessionKey });
  }

  /**
   * Get track status
   */
  async getTrackStatus(sessionKey) {
    return this.fetch('/race_control', { session_key: sessionKey });
  }

  /**
   * Get pit stop data
   */
  async getPitStops(sessionKey, driverNumber = null) {
    const params = { session_key: sessionKey };
    if (driverNumber) params.driver_number = driverNumber;
    return this.fetch('/pit', params);
  }

  /**
   * Get time intervals
   */
  async getIntervals(sessionKey) {
    return this.fetch('/intervals', { session_key: sessionKey });
  }

  /**
   * Get car telemetry
   */
  async getTelemetry(sessionKey, driverNumber) {
    return this.fetch('/car_data', {
      session_key: sessionKey,
      driver_number: driverNumber,
    });
  }

  /**
   * Get location data (for track map)
   */
  async getLocation(sessionKey, driverNumber = null) {
    const params = { session_key: sessionKey };
    if (driverNumber) params.driver_number = driverNumber;
    return this.fetch('/location', params);
  }
}

// Export singleton instance
export const openf1 = new OpenF1Client();

// Export class for custom instances
export default OpenF1Client;
