import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.data?.message) {
      return Promise.reject(new Error(error.response.data.message));
    }
    return Promise.reject(error);
  }
);

const handleApiError = (error) => {
  if (error.code === 'ERR_NETWORK' || !error.response) {
    return 'Unable to connect to the server. Please check if the backend is running.';
  }
  if (error.response?.data?.errors) {
    return error.response.data.errors.map((e) => e.msg).join(', ');
  }
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  return 'Something went wrong. Please try again.';
};

const projectsAPI = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return api.get(`/projects${query ? `?${query}` : ''}`);
  },
  getById: (id) => api.get(`/projects/${id}`),
  create: (data) => api.post('/projects', data),
  uploadFiles: (formData) =>
    api.post('/projects/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  incrementDownload: (id) => api.put(`/projects/${id}/download`),
  getFeatured: () => api.get('/projects/featured'),
  getLatest: () => api.get('/projects/latest'),
  getPopular: () => api.get('/projects/popular'),
  getTopDownloaded: () => api.get('/projects/top-downloaded'),
  getStats: () => api.get('/projects/stats'),
};

const categoriesAPI = {
  getAll: () => api.get('/categories'),
  getBySlug: (slug) => api.get(`/categories/${slug}`),
};

const adminAPI = {
  login: (credentials) => api.post('/admin/auth/login', credentials),
  register: (credentials) => api.post('/admin/auth/register', credentials),
  getProfile: () => api.get('/admin/auth/profile'),
  updatePassword: (data) => api.put('/admin/auth/password', data),
  getDashboard: () => api.get('/admin/dashboard'),
  getPending: () => api.get('/admin/projects/pending'),
  getApproved: () => api.get('/admin/projects/approved'),
  getRejected: () => api.get('/admin/projects/rejected'),
  approveProject: (id) => api.put(`/admin/projects/${id}/approve`),
  rejectProject: (id, reason) => api.put(`/admin/projects/${id}/reject`, { reason }),
  editProject: (id, data) => api.put(`/admin/projects/${id}`, data),
  deleteProject: (id) => api.delete(`/admin/projects/${id}`),
  getAnalytics: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return api.get(`/admin/analytics${query ? `?${query}` : ''}`);
  },
  manageFiles: () => api.get('/admin/files'),
};

export { projectsAPI, categoriesAPI, adminAPI, handleApiError };
export default api;
