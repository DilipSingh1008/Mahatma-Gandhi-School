const mongoose = require('mongoose');

const settingSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true }, // e.g. 'contactInfo', 'siteMetadata'
  value: { type: mongoose.Schema.Types.Mixed, required: true } // allow flexible object
}, { timestamps: true });

module.exports = mongoose.model('Setting', settingSchema);
