const express = require('express');
const router = express.Router();
const Race = require('../models/Race');
const Result = require('../models/Result');
const LapTime = require('../models/LapTime');
const PitStop = require('../models/PitStop');
const { validate, schemas } = require('../middleware/validate');
const logger = require('../config/logger');

/**
 * @swagger
 * /api/races:
 *   get:
 *     summary: Get all races with optional filtering
 *     tags: [Races]
 */
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 20, year, search, sort = 'date', order = 'desc' } = req.query;

    const query = {};
    if (year) {
      query.year = parseInt(year);
    }
    if (search) {
      const searchRegex = new RegExp(search, 'i');
      query.name = searchRegex;
    }

    const skip = (page - 1) * limit;
    const sortOrder = order === 'desc' ? -1 : 1;

    const [races, total] = await Promise.all([
      Race.find(query)
        .sort({ [sort]: sortOrder })
        .skip(skip)
        .limit(parseInt(limit))
        .populate('circuit', '-location')
        .lean(),
      Race.countDocuments(query),
    ]);

    res.json({
      success: true,
      data: {
        races,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    logger.error('Get races error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch races',
      error: error.message,
    });
  }
});

/**
 * @swagger
 * /api/races/{id}:
 *   get:
 *     summary: Get race by ID with full details
 *     tags: [Races]
 */
router.get('/:id', validate(schemas.id, 'params'), async (req, res) => {
  try {
    const raceId = parseInt(req.params.id);

    const race = await Race.findOne({ raceId })
      .populate('circuit', '-location')
      .lean();

    if (!race) {
      return res.status(404).json({
        success: false,
        message: 'Race not found',
      });
    }

    // Get race results
    const results = await Result.find({ raceId })
      .sort({ position: 1 })
      .populate('driver', 'forename surname code nationality')
      .populate('constructor', 'name')
      .lean();

    res.json({
      success: true,
      data: {
        race,
        results,
      },
    });
  } catch (error) {
    logger.error('Get race error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch race',
      error: error.message,
    });
  }
});

/**
 * @swagger
 * /api/races/{id}/laps:
 *   get:
 *     summary: Get lap times for a race
 *     tags: [Races]
 */
router.get('/:id/laps', validate(schemas.id, 'params'), async (req, res) => {
  try {
    const raceId = parseInt(req.params.id);
    const { driverId } = req.query;

    const query = { raceId };
    if (driverId) {
      query.driverId = parseInt(driverId);
    }

    const lapTimes = await LapTime.find(query)
      .sort({ lap: 1, position: 1 })
      .populate('driver', 'forename surname code')
      .lean();

    res.json({
      success: true,
      data: { lapTimes },
    });
  } catch (error) {
    logger.error('Get lap times error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch lap times',
      error: error.message,
    });
  }
});

/**
 * @swagger
 * /api/races/{id}/pitstops:
 *   get:
 *     summary: Get pit stops for a race
 *     tags: [Races]
 */
router.get('/:id/pitstops', validate(schemas.id, 'params'), async (req, res) => {
  try {
    const raceId = parseInt(req.params.id);

    const pitStops = await PitStop.find({ raceId })
      .sort({ lap: 1, stop: 1 })
      .populate('driver', 'forename surname code')
      .lean();

    res.json({
      success: true,
      data: { pitStops },
    });
  } catch (error) {
    logger.error('Get pit stops error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch pit stops',
      error: error.message,
    });
  }
});

module.exports = router;
