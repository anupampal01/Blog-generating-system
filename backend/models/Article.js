const mongoose = require('mongoose');

const ArticleSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  content: { type: String, required: true },
  metaDescription: { type: String },
  keywords: [String],
  faqs: [
    {
      question: String,
      answer: String
    }
  ],
  jsonLd: { type: Object },
  seoScore: { type: Number },
  readability: { type: Number },
  status: { type: String, default: 'draft' }, // draft/published
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Article', ArticleSchema);
