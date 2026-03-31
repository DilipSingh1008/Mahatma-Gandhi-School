const mongoose = require('mongoose');

const counterSchema = new mongoose.Schema({
  label: { type: String, required: true },
  value: { type: String, required: true },
  order: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Counter', counterSchema);
