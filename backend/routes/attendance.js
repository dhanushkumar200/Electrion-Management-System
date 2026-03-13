const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');
const Worker = require('../models/Worker');

// Get attendance for a specific month
router.get('/', async (req, res) => {
  try {
    const { start, end } = req.query;
    let query = {};
    if (start && end) {
      query.date = { $gte: new Date(start), $lte: new Date(end) };
    }
    const attendanceRecords = await Attendance.find(query).populate('workerId');
    res.json(attendanceRecords);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Mark attendance
router.post('/', async (req, res) => {
  try {
    const { workerId, date, status } = req.body;
    
    // Check if attendance already exists for worker on this date
    let attendance = await Attendance.findOne({ workerId, date: new Date(date) });

    if (attendance) {
      attendance.status = status;
      await attendance.save();
    } else {
      attendance = new Attendance({ workerId, date: new Date(date), status });
      await attendance.save();
    }

    res.json(attendance);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get salary calculation (Basic approach: dailyWage * present days)
router.get('/salary/:workerId', async (req, res) => {
  try {
    const worker = await Worker.findById(req.params.workerId);
    if (!worker) return res.status(404).json({ error: "Worker not found" });

    const attendanceRecords = await Attendance.find({ 
      workerId: req.params.workerId, 
      status: 'Present' 
    });

    const presentDays = attendanceRecords.length;
    const totalSalary = presentDays * worker.dailyWage;
    // Assuming simple calculation with no advances. For a real app, dues = totalSalary - paidAmounts.
    // Since payments aren't explicitly requested to be deeply tracked, we'll keep it simple.
    res.json({
      workerId: worker._id,
      name: worker.name,
      dailyWage: worker.dailyWage,
      presentDays,
      totalSalary,
      pendingDues: totalSalary // simple model where all total salary is pending until paid
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
