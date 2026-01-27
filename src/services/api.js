import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Text Analysis
export const analyzeText = async (text) => {
  const response = await api.post('/analyze/text', { text });
  return response.data;
};

// Face Analysis
export const analyzeFace = async (imageFile) => {
  const formData = new FormData();
  formData.append('image', imageFile);
  
  const response = await api.post('/analyze/face', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

// Speech Analysis
export const analyzeSpeech = async (audioFile) => {
  const formData = new FormData();
  formData.append('audio', audioFile);
  
  const response = await api.post('/analyze/speech', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

// Get History
export const getHistory = async (limit = 50, type = null) => {
  const params = { limit };
  if (type) params.type = type;
  
  const response = await api.get('/history', { params });
  return response.data;
};

// Get Statistics
export const getStatistics = async () => {
  const response = await api.get('/statistics');
  return response.data;
};

// Health Check
export const healthCheck = async () => {
  const response = await api.get('/health');
  return response.data;
};

export default api;