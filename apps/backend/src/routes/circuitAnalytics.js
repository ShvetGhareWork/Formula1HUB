const express = require('express');
const router = express.Router();
const Circuit = require('../models/Circuit');
const Race = require('../models/Race');
const Result = require('../models/Result');
const Driver = require('../models/Driver');
const logger = require('../config/logger');

/**
 * GET /api/circuits/:id/analytics
 * Get detailed analytics for a circuit
 */
router.get('/:id/analytics', async (req, res) => {
  try {
    const { id } = req.params;

    // Get circuit info
    const circuit = await Circuit.findOne({ circuitId: id }).lean();
    if (!circuit) {
      return res.status(404).json({
        success: false,
        message: 'Circuit not found'
      });
    }

    // Get all races at this circuit
    const races = await Race.find({ circuitId: id }).lean();
    const raceIds = races.map(r => r.raceId);

    // Get all results from races at this circuit
    const results = await Result.find({ raceId: { $in: raceIds } }).lean();

    // Calculate top drivers at this circuit
    const driverWins = {};
    results.filter(r => r.position === 1).forEach(r => {
      driverWins[r.driverId] = (driverWins[r.driverId] || 0) + 1;
    });

    const topDriverIds = Object.entries(driverWins)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([driverId]) => driverId);

    const topDrivers = await Driver.find({ driverId: { $in: topDriverIds } }).lean();
    const topDriversWithWins = topDrivers.map(driver => ({
      name: `${driver.forename} ${driver.surname}`,
      nationality: driver.nationality,
      wins: driverWins[driver.driverId]
    })).sort((a, b) => b.wins - a.wins);

    // Calculate statistics
    const poleWins = results.filter(r => r.position === 1 && r.grid === 1).length;
    const totalRaces = races.length;
    const poleWinRate = totalRaces > 0 ? ((poleWins / totalRaces) * 100).toFixed(1) : 0;

    // Placeholder values for data we don't have
    const analytics = {
      length: circuit.length || 'N/A',
      corners: 'N/A', // Would need additional data
      laps: 'N/A', // Would need race data
      drsZones: 'N/A', // Would need additional data
      fastestLap: null, // Would need lap time data
      topSpeed: null, // Would need telemetry data
      topDrivers: topDriversWithWins,
      avgOvertakes: 'N/A', // Would need detailed race data
      safetyCarRate: 'N/A', // Would need safety car data
      poleWinRate,
      totalRaces,
    };

    res.json({
      success: true,
      data: analytics
    });

  } catch (error) {
    logger.error('Get circuit analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch circuit analytics',
      error: error.message
    });
  }
});

module.exports = router;
