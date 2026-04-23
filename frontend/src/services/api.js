import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync('userToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (username, email, password) => api.post('/auth/register', { username, email, password }),
  checkAuth: () => api.get('/auth/checkAuth'),
};

export const projectAPI = {
  createProject: (name, description) => api.post('/projects', { name, description }),
  getProjects: () => api.get('/projects'),
  addMember: (projectId, publicTag) => api.post(`/projects/${projectId}/members`, { publicTag }),
  getMembers: (projectId) => api.get(`/projects/${projectId}/members`),
  deleteProject: (projectId) => api.delete(`/projects/${projectId}`),
};

export const taskAPI = {
  getTasks: (projectId = null) => {
    const url = projectId ? `/tasks?projectId=${projectId}` : '/tasks';
    return api.get(url);
  },
  createTask: (title, description, projectId = null) => api.post('/tasks', { title, description, projectId }),
  updateStatus: (id, status) => api.put(`/tasks/${id}`, { status }),
  deleteTask: (id) => api.delete(`/tasks/${id}`),
};

export default api;
