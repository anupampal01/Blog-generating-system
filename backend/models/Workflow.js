const mongoose = require('mongoose');

const WorkflowSchema = new mongoose.Schema({
  name: { type: String, required: true },
  webhookUrl: { type: String, required: true },
  lastRun: { type: Date },
  status: { type: String, default: 'idle' } // idle/running/completed
});

module.exports = mongoose.model('Workflow', WorkflowSchema);
