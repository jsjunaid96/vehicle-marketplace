const express = require('express');
const router = express.Router();
const Category = require('../models/Category');
const Advertisement = require('../models/Advertisement');

// New route to get live advertisement counts by category
router.get('/ad-counts', async (req, res) => {
  try {
    const result = await Advertisement.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 } } }
    ]);
    // Return: [{category: ..., count: ...}, ...]
    const massaged = result.map(r => ({ category: r._id, count: r.count }));
    res.json(massaged);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all categories
router.get('/', async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get category by name
router.get('/:name', async (req, res) => {
  try {
    const category = await Category.findOne({ name: req.params.name });
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }
    res.json(category);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;