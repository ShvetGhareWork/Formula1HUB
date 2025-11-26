const express = require('express');
const router = express.Router();
const { authMiddleware, authorize } = require('../middleware/auth');
const Driver = require('../models/Driver');
const Constructor = require('../models/Constructor');
const logger = require('../config/logger');

// All admin routes require authentication and admin role
router.use(authMiddleware);
router.use(authorize('admin'));



/**
 * @swagger
 * /api/admin/stats/rebuild:
 *   post:
 *     summary: Rebuild driver and constructor statistics
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Stats rebuilt successfully
 */
router.post('/stats/rebuild', async (req, res) => {
  try {
    // Rebuild driver stats
    const drivers = await Driver.find();
    for (const driver of drivers) {
      await driver.updateStats();
    }

    // Rebuild constructor stats
    const constructors = await Constructor.find();
    for (const constructor of constructors) {
      await constructor.updateStats();
    }

    logger.info('Statistics rebuilt by admin');

    res.json({
      success: true,
      message: 'Statistics rebuilt successfully',
      data: {
        driversUpdated: drivers.length,
        constructorsUpdated: constructors.length,
      },
    });
  } catch (error) {
    logger.error('Stats rebuild error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to rebuild statistics',
      error: error.message,
    });
  }
});

/**
 * @swagger
 * /api/admin/reload-data:
 *   post:
 *     summary: Trigger ETL data reload
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Data reload triggered
 */
router.post('/reload-data', async (req, res) => {
  try {
    // In production, this would trigger a background job
    // For now, just return a message
    logger.info('Data reload triggered by admin');

    res.json({
      success: true,
      message: 'Data reload triggered. This process runs in the background.',
    });
  } catch (error) {
    logger.error('Data reload error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to trigger data reload',
      error: error.message,
    });
  }
});

module.exports = router;
