import React from 'react';

export default function SEOStats({ metrics }) {
  if (!metrics) return <div className="card">No metrics available.</div>;

  return (
    <div className="card">
      <h3>SEO & Readability</h3>
      <ul style={{lineHeight:1.8}}>
        <li><strong>Keyword density:</strong> {metrics.keywordDensity ?? '—'}%</li>
        <li><strong>Readability (Flesch):</strong> {metrics.readabilityScore ?? '—'}</li>
        <li><strong>Internal links:</strong> {metrics.internalLinks ?? 0}</li>
        <li><strong>Recorded:</strong> {new Date(metrics.createdAt).toLocaleString()}</li>
      </ul>
    </div>
  );
}
