import React from 'react';

export default function WorkflowStatus({ workflow, onTrigger }) {
  return (
    <div className="card">
      <h4 style={{margin:'0 0 8px 0'}}>{workflow.name}</h4>
      <p className="muted">Status: {workflow.status || 'idle'}</p>
      <p className="muted">Last run: {workflow.lastRun ? new Date(workflow.lastRun).toLocaleString() : 'Never'}</p>
      <div style={{marginTop:12}}>
        <button className="btn small" onClick={() => onTrigger(workflow._id)}>Trigger</button>
      </div>
    </div>
  );
}
