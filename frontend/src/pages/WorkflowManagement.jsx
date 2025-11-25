import React, { useEffect, useState } from 'react';
import WorkflowStatus from '../components/WorkflowStatus';
import * as workflowService from '../services/workflowService';

export default function WorkflowManagement() {
  const [workflows, setWorkflows] = useState([]);
  const [msg, setMsg] = useState('');

  const load = async () => {
    try {
      const data = await workflowService.getAll();
      setWorkflows(data || []);
    } catch (err) {
      console.error(err);
      setMsg('Failed to load workflows.');
    }
  };

  useEffect(() => { load(); }, []);

  const trigger = async (id) => {
    setMsg('Triggering workflow...');
    try {
      await workflowService.triggerWorkflow(id);
      setMsg('Workflow triggered. Check n8n for execution.');
      load();
    } catch (err) {
      console.error(err);
      setMsg('Failed to trigger workflow.');
    }
  };

  return (
    <div>
      <header style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16}}>
        <h2>Workflows</h2>
        <div>
          <button className="btn" onClick={load}>Refresh</button>
        </div>
      </header>

      {msg && <div className="card" style={{marginBottom:12}}>{msg}</div>}

      <div className="grid cols-3">
        {workflows.length === 0 ? <div className="card">No workflows configured.</div> :
          workflows.map(w => <WorkflowStatus key={w._id} workflow={w} onTrigger={trigger} />)
        }
      </div>
    </div>
  );
}
