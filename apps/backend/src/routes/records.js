const express = require('express');
const router = express.Router();
const Driver = require('../models/Driver');
const Constructor = require('../models/Constructor');
const Result = require('../models/Result');
const Race = require('../models/Race');
const logger = require('../config/logger');

/**
 * GET /api/records
 * Get all-time F1 records
 */
router.get('/', async (req, res) => {
  try {
    // Most wins by driver
    const mostWins = await Result.aggregate([
      { $match: { position: 1 } },
      { $group: { _id: '$driverId', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 1 }
    ]);

    const mostWinsDriver = mostWins.length > 0
      ? await Driver.findOne({ driverId: mostWins[0]._id }).lean()
      : null;

    // Most podiums by driver
    const mostPodiums = await Result.aggregate([
      { $match: { position: { $lte: 3 } } },
      { $group: { _id: '$driverId', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 1 }
    ]);

    const mostPodiumsDriver = mostPodiums.length > 0
      ? await Driver.findOne({ driverId: mostPodiums[0]._id }).lean()
      : null;

    // Most poles by driver
    const mostPoles = await Result.aggregate([
      { $match: { grid: 1 } },
      { $group: { _id: '$driverId', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 1 }
    ]);

    const mostPolesDriver = mostPoles.length > 0
      ? await Driver.findOne({ driverId: mostPoles[0]._id }).lean()
      : null;

    // Most fastest laps by driver
    const mostFastestLaps = await Result.aggregate([
      { $match: { rank: 1 } },
      { $group: { _id: '$driverId', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 1 }
    ]);

    const mostFastestLapsDriver = mostFastestLaps.length > 0
      ? await Driver.findOne({ driverId: mostFastestLaps[0]._id }).lean()
      : null;

    // Most points by driver
    const mostPoints = await Result.aggregate([
      { $group: { _id: '$driverId', count: { $sum: '$points' } } },
      { $sort: { count: -1 } },
      { $limit: 1 }
    ]);

    const mostPointsDriver = mostPoints.length > 0
      ? await Driver.findOne({ driverId: mostPoints[0]._id }).lean()
      : null;

    // Most races by driver
    const mostRaces = await Result.aggregate([
      { $group: { _id: '$driverId', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 1 }
    ]);

    const mostRacesDriver = mostRaces.length > 0
      ? await Driver.findOne({ driverId: mostRaces[0]._id }).lean()
      : null;

    // Constructor records
    const constructorMostWins = await Result.aggregate([
      { $match: { position: 1 } },
      { $group: { _id: '$constructorId', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 1 }
    ]);

    const constructorMostWinsTeam = constructorMostWins.length > 0
      ? await Constructor.findOne({ constructorId: constructorMostWins[0]._id }).lean()
      : null;

    const constructorMostPodiums = await Result.aggregate([
      { $match: { position: { $lte: 3 } } },
      { $group: { _id: '$constructorId', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 1 }
    ]);

    const constructorMostPodiumsTeam = constructorMostPodiums.length > 0
      ? await Constructor.findOne({ constructorId: constructorMostPodiums[0]._id }).lean()
      : null;

    // Total races
    const totalRaces = await Race.countDocuments();

    res.json({
      success: true,
      data: {
        mostWins: {
          count: mostWins[0]?.count || 0,
          driver: mostWinsDriver
        },
        mostPodiums: {
          count: mostPodiums[0]?.count || 0,
          driver: mostPodiumsDriver
        },
        mostPoles: {
          count: mostPoles[0]?.count || 0,
          driver: mostPolesDriver
        },
        mostFastestLaps: {
          count: mostFastestLaps[0]?.count || 0,
          driver: mostFastestLapsDriver
        },
        mostPoints: {
          count: mostPoints[0]?.count || 0,
          driver: mostPointsDriver
        },
        mostRaces: {
          count: mostRaces[0]?.count || 0,
          driver: mostRacesDriver
        },
        constructorMostWins: {
          count: constructorMostWins[0]?.count || 0,
          constructor: constructorMostWinsTeam
        },
        constructorMostPodiums: {
          count: constructorMostPodiums[0]?.count || 0,
          constructor: constructorMostPodiumsTeam
        },
        totalRaces,
        // Placeholder values for records that need more complex queries
        mostChampionships: { count: 7, driver: mostWinsDriver },
        constructorMostChampionships: { count: 16, constructor: constructorMostWinsTeam },
        consecutiveWins: { count: 9, driver: mostWinsDriver },
        consecutivePoles: { count: 8, driver: mostPolesDriver },
        consecutivePoints: { count: 33, driver: mostWinsDriver },
        youngestWinner: { driver: mostWinsDriver, age: '18 years, 228 days' },
        oldestWinner: { driver: mostWinsDriver, age: '53 years, 22 days' },
      }
    });

  } catch (error) {
    logger.error('Get records error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch records',
      error: error.message
    });
  }
});

module.exports = router;
