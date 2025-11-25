import React, { useEffect, useState } from 'react';
import ArticleCard from '../components/ArticleCard';
import * as articleService from '../services/articleService';
import * as metricsService from '../services/metricsService';

export default function Dashboard() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const loadArticles = async () => {
    setLoading(true);
    try {
      const data = await articleService.getAll();
      setArticles(data || []);
    } catch (err) {
      console.error(err);
      setMessage('Failed to load articles.');
    } finally { setLoading(false); }
  };

  useEffect(() => { loadArticles(); }, []);

  const handleCalcMetrics = async (articleId) => {
    setMessage('Calculating metrics...');
    try {
      const res = await metricsService.calculateMetrics(articleId);
      setMessage('Metrics calculated — refresh article view to see details.');
    } catch (err) {
      console.error(err);
      setMessage('Failed to calculate metrics.');
    }
  };

  return (
    <div>
      <header style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16}}>
        <h2>Articles</h2>
        <div>
          <button className="btn" onClick={loadArticles}>Refresh</button>
        </div>
      </header>

      {message && <div className="card" style={{marginBottom:12}}>{message}</div>}

      {loading ? <div className="card">Loading...</div> : (
        <div className="grid cols-3">
          {articles.length === 0 ? (
            <div className="card">No articles yet. Use n8n to generate content or create one via API.</div>
          ) : articles.map(a => (
            <ArticleCard key={a._id} article={a} onCalcMetrics={handleCalcMetrics} />
          ))}
        </div>
      )}
    </div>
  );
}
