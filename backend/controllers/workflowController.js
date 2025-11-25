const axios = require('axios');
const Workflow = require('../models/Workflow');

// Create workflow
exports.createWorkflow = async (req, res) => {
  try {
    const workflow = await Workflow.create(req.body);
    res.status(201).json(workflow);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get workflows
exports.getWorkflows = async (req, res) => {
  try {
    const workflows = await Workflow.find();
    res.status(200).json(workflows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Trigger workflow
exports.triggerWorkflow = async (req, res) => {
  try {
    const { workflowId } = req.params;
    const workflow = await Workflow.findById(workflowId);

    if (!workflow) {
      return res.status(404).json({ error: 'Workflow not found' });
    }

    // Send POST request to webhook
    const response = await axios.post(workflow.webhookUrl, {
      workflowId,
      triggeredAt: new Date(),
      message: "Webhook triggered from Node.js backend"
    });

    // Update workflow status
    workflow.lastRun = new Date();
    workflow.status = 'running';
    await workflow.save();

    res.status(200).json({
      message: 'Workflow triggered successfully',
      webhookResponse: response.data,
      workflowStatus: workflow.status
    });

  } catch (err) {
    res.status(500).json({
      error: err.message,
      suggestion: "Make sure your webhook URL exists and is valid."
    });
  }
};
