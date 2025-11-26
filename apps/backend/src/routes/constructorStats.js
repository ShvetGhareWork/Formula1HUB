const express = require('express');
const router = express.Router();
const Constructor = require('../models/Constructor');
const Result = require('../models/Result');
const logger = require('../config/logger');

/**
 * GET /api/constructors/:id/stats
 * Get comprehensive statistics for a constructor
 */
router.get('/:id/stats', async (req, res) => {
  try {
    const { id } = req.params;

    // Get constructor info
    const constructor = await Constructor.findOne({ constructorId: id }).lean();
    if (!constructor) {
      return res.status(404).json({
        success: false,
        message: 'Constructor not found'
      });
    }

    // Get all results for this constructor
    const results = await Result.find({ constructorId: id }).lean();

    // Calculate statistics
    const stats = {
      constructor,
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
      oneTwo: 0, // Would need to calculate 1-2 finishes
    };

    res.json({
      success: true,
      data: stats
    });

  } catch (error) {
    logger.error('Get constructor stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch constructor statistics',
      error: error.message
    });
  }
});

module.exports = router;
