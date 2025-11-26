const express = require('express');
const router = express.Router();
const Driver = require('../models/Driver');
const Result = require('../models/Result');
const logger = require('../config/logger');

/**
 * GET /api/drivers/:id/stats
 * Get comprehensive statistics for a driver
 */
router.get('/:id/stats', async (req, res) => {
  try {
    const { id } = req.params;

    // Get driver info
    const driver = await Driver.findOne({ driverId: id }).lean();
    if (!driver) {
      return res.status(404).json({
        success: false,
        message: 'Driver not found'
      });
    }

    // Get all results for this driver
    const results = await Result.find({ driverId: id }).lean();

    // Calculate statistics
    const stats = {
      driver,
      totalRaces: results.length,
      wins: results.filter(r => r.position === 1).length,
      podiums: results.filter(r => r.position <= 3).length,
      poles: results.filter(r => r.grid === 1).length,
      fastestLaps: results.filter(r => r.rank === 1).length,
      totalPoints: results.reduce((sum, r) => sum + (r.points || 0), 0),
      dnfs: results.filter(r => !r.position || r.position === null).length,
      championships: 0, // Would need standings data
      averagePosition: results.filter(r => r.position).length > 0
        ? results.filter(r => r.position).reduce((sum, r) => sum + r.position, 0) / results.filter(r => r.position).length
        : 0,
      bestFinish: results.filter(r => r.position).length > 0
        ? Math.min(...results.filter(r => r.position).map(r => r.position))
        : null,
      worstFinish: results.filter(r => r.position).length > 0
        ? Math.max(...results.filter(r => r.position).map(r => r.position))
        : null,
    };

    res.json({
      success: true,
      data: stats
    });

  } catch (error) {
    logger.error('Get driver stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch driver statistics',
      error: error.message
    });
  }
});

module.exports = router;
