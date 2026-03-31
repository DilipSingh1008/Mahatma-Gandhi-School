const express = require('express');
const router = express.Router();
const Setting = require('../models/Setting');
const authMiddleware = require('../middleware/auth');

// GET all settings
router.get('/', async (req, res) => {
  try {
    const settings = await Setting.find();
    
    // Convert array of {key, value} to a single object {key1: val1, key2: val2} for easier frontend consumption
    const formattedSettings = settings.reduce((acc, current) => {
      acc[current.key] = current.value;
      return acc;
    }, {});
    
    res.json(formattedSettings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPSERT setting (Admin only)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const updates = Object.entries(req.body);
    
    const promises = updates.map(([key, value]) => {
      return Setting.findOneAndUpdate(
        { key },
        { value },
        { new: true, upsert: true }
      );
    });
    
    await Promise.all(promises);
    res.json({ message: 'Settings updated successfully' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
