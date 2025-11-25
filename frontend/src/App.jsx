import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import ArticleView from './pages/ArticleView';
import WorkflowManagement from './pages/WorkflowManagement';

export default function App() {
  return (
    <div className="app">
      <nav className="topbar">
        <h1 className="brand">Healthy Gut</h1>
        <div className="navlinks">
          <Link to="/">Dashboard</Link>
          <Link to="/workflows">Workflows</Link>
        </div>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/articles/:id" element={<ArticleView />} />
          <Route path="/workflows" element={<WorkflowManagement />} />
        </Routes>
      </main>

      <footer className="footer">
        <small>Healthy Gut • Admin dashboard</small>
      </footer>
    </div>
  );
}
