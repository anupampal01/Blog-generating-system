import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import * as articleService from '../services/articleService';
import * as metricsService from '../services/metricsService';
import SEOStats from '../components/SEOStats';

export default function ArticleView() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const load = async () => {
    try {
      setLoading(true);
      const a = await articleService.getById(id);
      setArticle(a);
      const m = await metricsService.getMetricsByArticle(id);
      setMetrics(m);
    } catch (err) {
      console.error(err);
      setMessage('Failed to load article.');
    } finally { setLoading(false); }
  };

  useEffect(() => { load(); }, [id]);

  const handleRecalc = async () => {
    setMessage('Recalculating metrics...');
    try {
      const res = await metricsService.calculateMetrics(id);
      setMetrics(res);
      setMessage('Metrics updated.');
    } catch (err) {
      console.error(err);
      setMessage('Failed to calculate metrics.');
    }
  };

  if (loading) return <div className="card">Loading...</div>;
  if (!article) return <div className="card">Article not found.</div>;

  return (
    <div className="grid cols-2" style={{alignItems:'start'}}>
      <div className="card">
        <h2>{article.title}</h2>
        <p className="muted">Slug: <code>{article.slug}</code></p>
        <div style={{marginTop:12, whiteSpace:'pre-wrap'}} dangerouslySetInnerHTML={{__html: article.content}} />
      </div>

      <div style={{display:'flex',flexDirection:'column',gap:12}}>
        <SEOStats metrics={metrics} />
        <div className="card">
          <h3>Actions</h3>
          <div style={{display:'flex',gap:8}}>
            <button className="btn" onClick={handleRecalc}>Recalculate Metrics</button>
            <a className="btn secondary" href={`/api/articles/${id}`} target="_blank" rel="noreferrer">Open API</a>
          </div>
          {message && <p style={{marginTop:8}}>{message}</p>}
        </div>
      </div>
    </div>
  );
}
