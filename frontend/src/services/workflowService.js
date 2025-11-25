import { API_BASE } from './_config';
import axios from 'axios';

const endpoint = `${API_BASE}/api/workflows`;

export const getAll = async () => {
  const res = await axios.get(endpoint);
  return res.data;
};

export const triggerWorkflow = async (workflowId) => {
  const res = await axios.post(`${endpoint}/${workflowId}/trigger`);
  return res.data;
};
