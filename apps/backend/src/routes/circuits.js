const express = require('express');
const router = express.Router();
const { Circuit } = require('../models');


// Get all circuits (paginated)
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const sort = req.query.sort || 'name';
    const order = req.query.order || 'asc';
    const search = req.query.search;

    const query = {};
    if (search) {
      const searchRegex = new RegExp(search, 'i');
      query.$or = [
        { name: searchRegex },
        { locality: searchRegex },
        { country: searchRegex },
      ];
    }

    const skip = (page - 1) * limit;
    const sortOrder = order === 'desc' ? -1 : 1;

    const [circuits, total] = await Promise.all([
      Circuit.find(query).select('-location').sort({ [sort]: sortOrder }).skip(skip).limit(limit),
      Circuit.countDocuments(query),
    ]);

    res.json({
      circuits,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get circuit by ID
router.get('/:id', async (req, res) => {
  try {
    const circuit = await Circuit.findOne({ circuitId: req.params.id }).select('-location');
    if (!circuit) {
      return res.status(404).json({ message: 'Circuit not found' });
    }
    res.json(circuit);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
