const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema({
  imageUrl: { type: String, required: true },
  title: { type: String },
  category: { type: String, default: 'general' }
}, { timestamps: true });

module.exports = mongoose.model('Gallery', gallerySchema);
