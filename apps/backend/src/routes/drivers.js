const express = require('express');
const router = express.Router();
const Driver = require('../models/Driver');
const Result = require('../models/Result');
const { validate, schemas } = require('../middleware/validate');
const logger = require('../config/logger');

/**
 * @swagger
 * /api/drivers:
 *   get:
 *     summary: Get all drivers with pagination
 *     tags: [Drivers]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *       - in: query
 *         name: nationality
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of drivers
 */
router.get('/', validate(schemas.pagination, 'query'), async (req, res) => {
  try {
    const { page = 1, limit = 20, sort = 'surname', order = 'asc', nationality, search } = req.query;
    
    const query = {};
    if (nationality) {
      query.nationality = nationality;
    }

    if (search) {
      const searchRegex = new RegExp(search, 'i');
      query.$or = [
        { forename: searchRegex },
        { surname: searchRegex },
      ];
    }

    const skip = (page - 1) * limit;
    const sortOrder = order === 'desc' ? -1 : 1;

    const [drivers, total] = await Promise.all([
      Driver.find(query)
        .sort({ [sort]: sortOrder })
        .skip(skip)
        .limit(parseInt(limit))
        .lean(),
      Driver.countDocuments(query),
    ]);

    res.json({
      success: true,
      data: {
        drivers,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    logger.error('Get drivers error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch drivers',
      error: error.message,
    });
  }
});

/**
 * @swagger
 * /api/drivers/{id}:
 *   get:
 *     summary: Get driver by ID
 *     tags: [Drivers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Driver details
 */
router.get('/:id', validate(schemas.id, 'params'), async (req, res) => {
  try {
    const driverId = parseInt(req.params.id);

    const driver = await Driver.findOne({ driverId }).lean();

    if (!driver) {
      return res.status(404).json({
        success: false,
        message: 'Driver not found',
      });
    }

    // Get recent results
    const recentResults = await Result.find({ driverId })
      .sort({ 'race.date': -1 })
      .limit(10)
      .populate('race', 'name year round date')
      .populate('constructor', 'name')
      .lean();

    res.json({
      success: true,
      data: {
        driver,
        recentResults,
      },
    });
  } catch (error) {
    logger.error('Get driver error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch driver',
      error: error.message,
    });
  }
});

/**
 * @swagger
 * /api/drivers/{id}/stats:
 *   get:
 *     summary: Get driver statistics by year
 *     tags: [Drivers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Driver statistics
 */
router.get('/:id/stats', validate(schemas.id, 'params'), async (req, res) => {
  try {
    const driverId = parseInt(req.params.id);

    const driver = await Driver.findOne({ driverId });
    if (!driver) {
      return res.status(404).json({
        success: false,
        message: 'Driver not found',
      });
    }

    // Aggregate stats by year
    const statsByYear = await Result.aggregate([
      { $match: { driverId } },
      {
        $lookup: {
          from: 'races',
          localField: 'raceId',
          foreignField: 'raceId',
          as: 'race',
        },
      },
      { $unwind: '$race' },
      {
        $group: {
          _id: '$race.year',
          races: { $sum: 1 },
          wins: {
            $sum: { $cond: [{ $eq: ['$position', 1] }, 1, 0] },
          },
          podiums: {
            $sum: { $cond: [{ $lte: ['$position', 3] }, 1, 0] },
          },
          points: { $sum: '$points' },
          avgPosition: { $avg: '$position' },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.json({
      success: true,
      data: {
        driver: {
          id: driver.driverId,
          name: driver.fullName,
          nationality: driver.nationality,
        },
        statsByYear,
      },
    });
  } catch (error) {
    logger.error('Get driver stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch driver statistics',
      error: error.message,
    });
  }
});

module.exports = router;
