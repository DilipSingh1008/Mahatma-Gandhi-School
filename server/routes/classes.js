const express = require('express');
const router = express.Router();
const Class = require('../models/Class');
const authMiddleware = require('../middleware/auth');

// Get all classes
router.get('/', authMiddleware, async (req, res) => {
  try {
    const classes = await Class.find().populate('classTeacher');
    res.json(classes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get single class
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const dclass = await Class.findById(req.params.id).populate('classTeacher');
    if (!dclass) return res.status(404).json({ message: 'Class not found' });
    res.json(dclass);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create class
router.post('/', authMiddleware, async (req, res) => {
  try {
    const newClass = new Class(req.body);
    const savedClass = await newClass.save();
    res.status(201).json(savedClass);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update class
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const updatedClass = await Class.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updatedClass) return res.status(404).json({ message: 'Class not found' });
    res.json(updatedClass);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete class
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const deletedClass = await Class.findByIdAndDelete(req.params.id);
    if (!deletedClass) return res.status(404).json({ message: 'Class not found' });
    res.json({ message: 'Class deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
