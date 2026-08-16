const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema(
  {
    date: { type: Date, required: true },
    totalProjects: { type: Number, default: 0 },
    approvedProjects: { type: Number, default: 0 },
    pendingProjects: { type: Number, default: 0 },
    rejectedProjects: { type: Number, default: 0 },
    totalViews: { type: Number, default: 0 },
    totalDownloads: { type: Number, default: 0 },
    newSubmissions: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Analytics', analyticsSchema);
