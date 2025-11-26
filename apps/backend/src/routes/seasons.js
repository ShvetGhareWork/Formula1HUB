const express = require('express');
const router = express.Router();
const Race = require('../models/Race');
const Standing = require('../models/Standing');
const { validate, schemas } = require('../middleware/validate');
const logger = require('../config/logger');

/**
 * @swagger
 * /api/seasons:
 *   get:
 *     summary: Get all seasons
 *     tags: [Seasons]
 */
router.get('/', async (req, res) => {
  try {
    const seasons = await Race.aggregate([
      {
        $group: {
          _id: '$year',
          races: { $sum: 1 },
        },
      },
      { $sort: { _id: -1 } },
      {
        $project: {
          year: '$_id',
          races: 1,
          _id: 0,
        },
      },
    ]);

    res.json({
      success: true,
      data: { seasons },
    });
  } catch (error) {
    logger.error('Get seasons error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch seasons',
      error: error.message,
    });
  }
});

/**
 * @swagger
 * /api/seasons/{year}:
 *   get:
 *     summary: Get season details by year
 *     tags: [Seasons]
 */
router.get('/:year', validate(schemas.year, 'params'), async (req, res) => {
  try {
    const year = parseInt(req.params.year);

    // Get all races for the season
    const races = await Race.find({ year })
      .sort({ round: 1 })
      .populate('circuit', '-location')
      .lean();

    if (!races.length) {
      return res.status(404).json({
        success: false,
        message: 'Season not found',
      });
    }

    // Get standings
    const [driverStandings, constructorStandings] = await Promise.all([
      Standing.findOne({ year, type: 'driver' }).populate('driverStandings.driverId').lean(),
      Standing.findOne({ year, type: 'constructor' }).populate('constructorStandings.constructorId').lean(),
    ]);

    res.json({
      success: true,
      data: {
        year,
        races,
        driverStandings: driverStandings?.driverStandings || [],
        constructorStandings: constructorStandings?.constructorStandings || [],
      },
    });
  } catch (error) {
    logger.error('Get season error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch season',
      error: error.message,
    });
  }
});

module.exports = router;
