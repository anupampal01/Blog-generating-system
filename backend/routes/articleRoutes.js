const express = require('express');
const router = express.Router();
const articleController = require('../controllers/articleController');
const metricsController = require('../controllers/seoMetricsController');

router.post('/', articleController.createArticle);
router.get('/', articleController.getArticles);
router.get('/:id', articleController.getArticleById);
router.put('/:id', articleController.updateArticle);
router.delete('/:id', articleController.deleteArticle);

// SEO metrics
router.post('/:id/metrics', metricsController.calculateMetrics);

module.exports = router;
