import { API_BASE } from './_config';
import axios from 'axios';

const endpoint = `${API_BASE}/api/articles`;

export const getAll = async () => {
  const res = await axios.get(endpoint);
  return res.data;
};

export const getById = async (id) => {
  const res = await axios.get(`${endpoint}/${id}`);
  return res.data;
};

export const create = async (payload) => {
  const res = await axios.post(endpoint, payload);
  return res.data;
};

export const update = async (id, payload) => {
  const res = await axios.put(`${endpoint}/${id}`, payload);
  return res.data;
};

export const remove = async (id) => {
  const res = await axios.delete(`${endpoint}/${id}`);
  return res.data;
};
