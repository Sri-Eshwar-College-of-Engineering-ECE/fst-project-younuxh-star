import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  console.error('Request setup error:', error);
  return Promise.reject(error);
});

// Handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', {
      message: error.message,
      status: error.response?.status,
      data: error.response?.data,
      config: {
        url: error.config?.url,
        method: error.config?.method,
      }
    });

    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authService = {
  register: (data) => {
    console.log('Registering user with data:', data);
    return api.post('/auth/register', data);
  },
  login: (data) => {
    console.log('Logging in user with email:', data.email);
    return api.post('/auth/login', data);
  },
  getProfile: () => api.get('/auth/profile'),
};

export const voteService = {
  getCandidates: () => api.get('/vote/candidates'),
  vote: (data) => api.post('/vote/vote', data),
  getResults: () => api.get('/vote/results'),
};

export const adminService = {
  addCandidate: (data) => api.post('/admin/candidate', data),
  deleteCandidate: (id) => api.delete(`/admin/candidate/${id}`),
  createElection: (data) => api.post('/admin/election', data),
  getStats: () => api.get('/admin/stats'),
};

export default api;
