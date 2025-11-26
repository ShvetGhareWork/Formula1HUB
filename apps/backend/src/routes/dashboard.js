const express = require('express');
const router = express.Router();
const Race = require('../models/Race');
const Driver = require('../models/Driver');
const Constructor = require('../models/Constructor');
const Circuit = require('../models/Circuit');
const Result = require('../models/Result');
const logger = require('../config/logger');

/**
 * @swagger
 * /api/dashboard:
 *   get:
 *     summary: Get dashboard statistics
 *     tags: [Dashboard]
 */
router.get('/', async (req, res) => {
  try {
    // Get latest race
    const latestRace = await Race.findOne()
      .sort({ date: -1 })
      .populate('circuit', '-location')
      .lean();

    // Get latest race results if race exists
    let latestResults = [];
    let raceWinner = null;
    let fastestLap = null;
    
    if (latestRace) {
      latestResults = await Result.find({ raceId: latestRace.raceId })
        .sort({ position: 1 })
        .limit(10)
        .populate('driver', 'forename surname code nationality')
        .populate('constructor', 'name')
        .lean();
      
      // Get race winner
      raceWinner = latestResults[0];
      
      // Get fastest lap from latest race
      fastestLap = await Result.findOne({ 
        raceId: latestRace.raceId,
        fastestLapTime: { $exists: true, $ne: null }
      })
        .sort({ fastestLapTime: 1 })
        .populate('driver', 'forename surname')
        .lean();
    }

    // Get upcoming races (next 5)
    const upcomingRaces = await Race.find({ date: { $gte: new Date() } })
      .sort({ date: 1 })
      .limit(5)
      .populate('circuit', '-location')
      .lean();

    // Get total counts
    const [totalRaces, totalDrivers, totalConstructors, totalCircuits] = await Promise.all([
      Race.countDocuments(),
      Driver.countDocuments(),
      Constructor.countDocuments(),
      Circuit.countDocuments(),
    ]);

    // Get current season (latest year with races)
    const currentSeason = latestRace?.year || new Date().getFullYear();

    // Get season stats
    const seasonRaces = await Race.countDocuments({ year: currentSeason });
    const completedRaces = await Race.countDocuments({ 
      year: currentSeason,
      date: { $lt: new Date() }
    });

    // Get driver standings (top 10) with more details
    const driverStandings = await Result.aggregate([
      { $match: { year: currentSeason } },
      {
        $group: {
          _id: '$driverId',
          totalPoints: { $sum: '$points' },
          wins: { $sum: { $cond: [{ $eq: ['$position', 1] }, 1, 0] } },
          podiums: { $sum: { $cond: [{ $lte: ['$position', 3] }, 1, 0] } },
          races: { $sum: 1 },
        },
      },
      { $sort: { totalPoints: -1 } },
      { $limit: 10 },
    ]);

    // Populate driver info
    const driverIds = driverStandings.map(d => d._id);
    const drivers = await Driver.find({ driverId: { $in: driverIds } }).lean();
    const driverMap = new Map(drivers.map(d => [d.driverId, d]));

    const enrichedDriverStandings = driverStandings.map((standing, index) => ({
      ...standing,
      position: index + 1,
      driver: driverMap.get(standing._id),
    }));

    // Get constructor standings (top 10) with more details
    const constructorStandings = await Result.aggregate([
      { $match: { year: currentSeason } },
      {
        $group: {
          _id: '$constructorId',
          totalPoints: { $sum: '$points' },
          wins: { $sum: { $cond: [{ $eq: ['$position', 1] }, 1, 0] } },
          podiums: { $sum: { $cond: [{ $lte: ['$position', 3] }, 1, 0] } },
        },
      },
      { $sort: { totalPoints: -1 } },
      { $limit: 10 },
    ]);

    // Populate constructor info
    const constructorIds = constructorStandings.map(c => c._id);
    const constructors = await Constructor.find({ constructorId: { $in: constructorIds } }).lean();
    const constructorMap = new Map(constructors.map(c => [c.constructorId, c]));

    const enrichedConstructorStandings = constructorStandings.map((standing, index) => ({
      ...standing,
      position: index + 1,
      constructor: constructorMap.get(standing._id),
    }));

    // Get recent winners (last 5 races)
    const recentWinners = await Result.find({ 
      position: 1,
      year: currentSeason 
    })
      .sort({ raceId: -1 })
      .limit(5)
      .populate('driver', 'forename surname')
      .populate('constructor', 'name')
      .lean();

    res.json({
      success: true,
      data: {
        stats: {
          totalRaces,
          totalDrivers,
          totalConstructors,
          totalCircuits,
          currentSeason,
          seasonRaces,
          completedRaces,
          remainingRaces: seasonRaces - completedRaces,
        },
        latestRace,
        latestResults,
        raceWinner,
        fastestLap,
        upcomingRaces,
        driverStandings: enrichedDriverStandings,
        constructorStandings: enrichedConstructorStandings,
        recentWinners,
      },
    });
  } catch (error) {
    logger.error('Get dashboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch dashboard data',
      error: error.message,
    });
  }
});

module.exports = router;
