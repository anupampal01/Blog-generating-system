const express = require('express');
const router = express.Router();
const seoMetricsController = require('../controllers/seoMetricsController');

// Calculate metrics for a specific article
// POST /api/metrics/:articleId
router.post('/:articleId', seoMetricsController.calculateMetrics);

// Get metrics of a single article
// GET /api/metrics/:articleId
router.get('/:articleId', seoMetricsController.getMetricsByArticle);

// Get all metrics
// GET /api/metrics
router.get('/', seoMetricsController.getAllMetrics);

module.exports = router;
