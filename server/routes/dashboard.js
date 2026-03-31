const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const Teacher = require('../models/Teacher');
const Class = require('../models/Class');
const Notice = require('../models/Notice');
const authMiddleware = require('../middleware/auth');

// Get dashboard summary stats
router.get('/summary', authMiddleware, async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();
    const totalTeachers = await Teacher.countDocuments();
    const totalClasses = await Class.countDocuments();
    const totalNotices = await Notice.countDocuments();
    
    // Recent items
    const recentStudents = await Student.find().sort({ createdAt: -1 }).limit(5);
    const recentNotices = await Notice.find().sort({ createdAt: -1 }).limit(5);

    res.json({
      stats: {
        totalStudents,
        totalTeachers,
        totalClasses,
        totalNotices
      },
      recentStudents,
      recentNotices
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
