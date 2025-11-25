const Metrics = require('../models/Metrics');
const Article = require('../models/Article');
const { calculateKeywordDensity, calculateReadability } = require('../utils/seoUtils');

// Calculate and save metrics for an article
exports.calculateMetrics = async (req, res) => {
  try {
    const { articleId } = req.params;
    const article = await Article.findById(articleId);
    if (!article) return res.status(404).json({ error: 'Article not found' });

    const keywordDensity = calculateKeywordDensity(article.content, article.keywords);
    const readabilityScore = calculateReadability(article.content);

    const metrics = await Metrics.create({
      article: article._id,
      keywordDensity,
      readabilityScore
    });

    // Update article with SEO scores
    article.seoScore = keywordDensity;
    article.readability = readabilityScore;
    await article.save();

    res.status(200).json(metrics);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get metrics for a single article
exports.getMetricsByArticle = async (req, res) => {
  try {
    const metrics = await Metrics.findOne({ article: req.params.articleId }).populate('article', 'title slug');
    if (!metrics) return res.status(404).json({ error: 'Metrics not found' });
    res.status(200).json(metrics);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all metrics
exports.getAllMetrics = async (req, res) => {
  try {
    const metrics = await Metrics.find().populate('article', 'title slug');
    res.status(200).json(metrics);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
