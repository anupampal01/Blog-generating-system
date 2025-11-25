const express = require('express');
const router = express.Router();
const workflowController = require('../controllers/workflowController');

router.get('/', workflowController.getWorkflows);
router.post('/', workflowController.createWorkflow);
router.post('/:workflowId/trigger', workflowController.triggerWorkflow);

module.exports = router;
