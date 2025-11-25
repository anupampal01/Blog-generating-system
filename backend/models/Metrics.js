const mongoose = require('mongoose');

const MetricsSchema = new mongoose.Schema({
  article: { type: mongoose.Schema.Types.ObjectId, ref: 'Article' },
  keywordDensity: { type: Number },
  readabilityScore: { type: Number },
  internalLinks: { type: Number },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Metrics', MetricsSchema);
