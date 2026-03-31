const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rollNumber: { type: String, required: true, unique: true },
  class: { type: mongoose.Schema.Types.ObjectId, ref: 'Class', required: true },
  gender: { type: String, enum: ['Male', 'Female', 'Other'], required: true },
  dateOfBirth: { type: Date },
  fatherName: { type: String },
  motherName: { type: String },
  contactNumber: { type: String },
  address: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
