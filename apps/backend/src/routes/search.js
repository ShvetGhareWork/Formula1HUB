const express = require('express');
const router = express.Router();
const Driver = require('../models/Driver');
const Constructor = require('../models/Constructor');
const Race = require('../models/Race');
const Circuit = require('../models/Circuit');
const { validate, schemas } = require('../middleware/validate');
const logger = require('../config/logger');

/**
 * @swagger
 * /api/search:
 *   get:
 *     summary: Global search across drivers, constructors, races, and circuits
 *     tags: [Search]
 *     parameters:
 *       - in: query
 *         name: q
 *         required: true
 *         schema:
 *           type: string
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [driver, constructor, race, circuit]
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Search results
 */
router.get('/', validate(schemas.search, 'query'), async (req, res) => {
  try {
    const { q, type, limit = 10 } = req.query;
    const searchRegex = new RegExp(q, 'i');

    const results = {};

    if (!type || type === 'driver') {
      results.drivers = await Driver.find({
        $or: [
          { forename: searchRegex },
          { surname: searchRegex },
          { fullName: searchRegex },
          { code: searchRegex },
        ],
      })
        .limit(parseInt(limit))
        .select('driverId forename surname code nationality stats')
        .lean();
    }

    if (!type || type === 'constructor') {
      results.constructors = await Constructor.find({
        name: searchRegex,
      })
        .limit(parseInt(limit))
        .select('constructorId name nationality stats')
        .lean();
    }

    if (!type || type === 'race') {
      results.races = await Race.find({
        name: searchRegex,
      })
        .limit(parseInt(limit))
        .select('raceId name year round date')
        .populate('circuit', 'name country')
        .lean();
    }

    if (!type || type === 'circuit') {
      results.circuits = await Circuit.find({
        $or: [
          { name: searchRegex },
          { location: searchRegex },
          { country: searchRegex },
        ],
      })
        .limit(parseInt(limit))
        .select('circuitId name location country')
        .lean();
    }

    res.json({
      success: true,
      data: results,
    });
  } catch (error) {
    logger.error('Search error:', error);
    res.status(500).json({
      success: false,
      message: 'Search failed',
      error: error.message,
    });
  }
});

module.exports = router;
