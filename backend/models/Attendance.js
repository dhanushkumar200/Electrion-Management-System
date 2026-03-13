const mongoose = require('mongoose');

const AttendanceSchema = new mongoose.Schema({
  workerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Worker',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ['Present', 'Absent', 'Half-day'],
    required: true
  }
});

module.exports = mongoose.model('Attendance', AttendanceSchema);
