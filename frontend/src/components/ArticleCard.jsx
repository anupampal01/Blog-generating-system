import React from 'react';
import { Link } from 'react-router-dom';

export default function ArticleCard({ article, onCalcMetrics }) {
  const excerpt = article.content ? article.content.slice(0, 160) + '...' : '';

  return (
    <div className="card article-card">
      <h3>{article.title}</h3>
      <p className="muted">Slug: <code>{article.slug}</code></p>
      <p>{excerpt}</p>
      <div className="actions">
        <Link to={`/articles/${article._id}`} className="btn small">View</Link>
        <button className="btn secondary small" onClick={() => onCalcMetrics(article._id)}>
          Calculate SEO Metrics
        </button>
      </div>
    </div>
  );
}
