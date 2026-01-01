import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to headers if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  signup: (name, email, password, confirmPassword) =>
    api.post('/auth/signup', { name, email, password, confirmPassword }),
  login: (email, password) =>
    api.post('/auth/login', { email, password })
};

export const documentAPI = {
  upload: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/documents/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
  getDocuments: () => api.get('/documents'),
  getDocument: (id) => api.get(`/documents/${id}`),
  deleteDocument: (id) => api.delete(`/documents/${id}`)
};

export const queryAPI = {
  ask: (question) => api.post('/queries/ask', { question }),
  getHistory: () => api.get('/queries/history'),
  getQuery: (id) => api.get(`/queries/${id}`),
  deleteQuery: (id) => api.delete(`/queries/${id}`)
};

export default api;
