// routes/landRoutes.js
const express = require('express');
const Land = require('../models/Land');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Get all lands
router.get('/', protect, async (req, res) => {
  try {
    const lands = await Land.find().sort({ createdAt: -1 });
    res.json({ success: true, lands });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get land by ID
router.get('/:id', protect, async (req, res) => {
  try {
    const land = await Land.findById(req.params.id);
    if (!land) {
      return res.status(404).json({ success: false, message: 'Land not found' });
    }
    res.json({ success: true, land });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Create land
router.post('/', protect, async (req, res) => {
  try {
    const land = await Land.create(req.body);
    res.status(201).json({ success: true, land });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ success: false, message: 'Land ID already exists' });
    }
    res.status(500).json({ success: false, message: error.message });
  }
});

// Update land
router.put('/:id', protect, async (req, res) => {
  try {
    const land = await Land.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!land) {
      return res.status(404).json({ success: false, message: 'Land not found' });
    }
    res.json({ success: true, land });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Delete land
router.delete('/:id', protect, async (req, res) => {
  try {
    const land = await Land.findByIdAndDelete(req.params.id);
    if (!land) {
      return res.status(404).json({ success: false, message: 'Land not found' });
    }
    res.json({ success: true, message: 'Land deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
