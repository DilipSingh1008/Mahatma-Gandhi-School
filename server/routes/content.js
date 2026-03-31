const express = require('express');
const router = express.Router();
const PageContent = require('../models/PageContent');
const Counter = require('../models/Counter');
const authMiddleware = require('../middleware/auth');

// GET all page content
router.get('/pages', async (req, res) => {
  try {
    const content = await PageContent.find();
    res.json(content);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET specific page content
router.get('/pages/:page', async (req, res) => {
  try {
    const content = await PageContent.find({ page: req.params.page });
    res.json(content);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPSERT page content (Admin only)
router.post('/pages', authMiddleware, async (req, res) => {
  try {
    const { page, section, title, subtitle, description, extraData } = req.body;
    let content = await PageContent.findOneAndUpdate(
      { page, section },
      { title, subtitle, description, extraData },
      { new: true, upsert: true }
    );
    res.json(content);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET all counters
router.get('/counters', async (req, res) => {
  try {
    const counters = await Counter.find().sort({ order: 1 });
    res.json(counters);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// CREATE counter (Admin only)
router.post('/counters', authMiddleware, async (req, res) => {
  try {
    const newCounter = new Counter(req.body);
    const saved = await newCounter.save();
    res.json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// UPDATE counter
router.put('/counters/:id', authMiddleware, async (req, res) => {
  try {
    const updated = await Counter.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE counter
router.delete('/counters/:id', authMiddleware, async (req, res) => {
  try {
    await Counter.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
