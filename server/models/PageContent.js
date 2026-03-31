const mongoose = require('mongoose');

const pageContentSchema = new mongoose.Schema({
  page: { type: String, required: true }, // e.g. 'home'
  section: { type: String, required: true }, // e.g. 'hero'
  title: { type: String },
  subtitle: { type: String },
  description: { type: String },
  extraData: { type: mongoose.Schema.Types.Mixed } // for items like lists, pathways array, etc.
}, { timestamps: true });

// Ensure unique page/section combination
pageContentSchema.index({ page: 1, section: 1 }, { unique: true });

module.exports = mongoose.model('PageContent', pageContentSchema);
