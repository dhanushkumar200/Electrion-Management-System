const express = require('express');
const router = express.Router();
const Worker = require('../models/Worker');
const Attendance = require('../models/Attendance');
const Material = require('../models/Material');

// Get dashboard stats
router.get('/', async (req, res) => {
  try {
    const totalWorkers = await Worker.countDocuments();
    
    // Total working days marked as 'Present' for all workers
    const totalWorkingDays = await Attendance.countDocuments({ status: 'Present' });
    
    // Total expenses from materials
    const materials = await Material.find();
    const totalExpenses = materials.reduce((sum, mat) => sum + (mat.totalCost || 0), 0);
    
    // Total pending salary
    // Calculate salary for all workers based on present days
    const workers = await Worker.find();
    let totalPendingSalary = 0;
    
    // A more efficient mapping using aggregation could be used, but this is fine for simple system
    for (let worker of workers) {
        const presentDays = await Attendance.countDocuments({ workerId: worker._id, status: 'Present' });
        totalPendingSalary += (presentDays * worker.dailyWage);
    }

    res.json({
      totalWorkers,
      totalWorkingDays,
      totalExpenses,
      totalPendingSalary
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
