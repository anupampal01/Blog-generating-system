import { API_BASE } from './_config';
import axios from 'axios';

const endpoint = `${API_BASE}/api/metrics`;

export const calculateMetrics = async (articleId) => {
  const res = await axios.post(`${endpoint}/${articleId}`);
  return res.data;
};

export const getMetricsByArticle = async (articleId) => {
  try {
    const res = await axios.get(`${endpoint}/${articleId}`);
    return res.data;
  } catch (err) {
    // return null if none exist
    if (err.response && err.response.status === 404) return null;
    throw err;
  }
};

export const getAll = async () => {
  const res = await axios.get(endpoint);
  return res.data;
};
