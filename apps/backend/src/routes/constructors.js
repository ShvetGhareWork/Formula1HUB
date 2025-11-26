const express = require('express');
const router = express.Router();
const Constructor = require('../models/Constructor');
const Result = require('../models/Result');
const { validate, schemas } = require('../middleware/validate');
const logger = require('../config/logger');

/**
 * @swagger
 * /api/constructors:
 *   get:
 *     summary: Get all constructors
 *     tags: [Constructors]
 */
router.get('/', validate(schemas.pagination, 'query'), async (req, res) => {
  try {
    const { page = 1, limit = 20, sort = 'name', order = 'asc', search } = req.query;

    const query = {};
    if (search) {
      const searchRegex = new RegExp(search, 'i');
      query.$or = [
        { name: searchRegex },
        { nationality: searchRegex },
      ];
    }

    const skip = (page - 1) * limit;
    const sortOrder = order === 'desc' ? -1 : 1;

    const [constructors, total] = await Promise.all([
      Constructor.find(query)
        .sort({ [sort]: sortOrder })
        .skip(skip)
        .limit(parseInt(limit))
        .lean(),
      Constructor.countDocuments(query),
    ]);

    res.json({
      success: true,
      data: {
        constructors,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    logger.error('Get constructors error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch constructors',
      error: error.message,
    });
  }
});

/**
 * @swagger
 * /api/constructors/{id}:
 *   get:
 *     summary: Get constructor by ID
 *     tags: [Constructors]
 */
router.get('/:id', validate(schemas.id, 'params'), async (req, res) => {
  try {
    const constructorId = parseInt(req.params.id);

    const constructor = await Constructor.findOne({ constructorId }).lean();

    if (!constructor) {
      return res.status(404).json({
        success: false,
        message: 'Constructor not found',
      });
    }

    res.json({
      success: true,
      data: { constructor },
    });
  } catch (error) {
    logger.error('Get constructor error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch constructor',
      error: error.message,
    });
  }
});

module.exports = router;
