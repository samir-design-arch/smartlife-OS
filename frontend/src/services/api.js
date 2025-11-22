import axios from 'axios';

const API_URL = 'http://localhost:8000';

const api = axios.create({
    baseURL: API_URL,
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const auth = {
    login: (email, password) => api.post('/auth/login', { username: email, password }),
    signup: (data) => api.post('/auth/signup', data),
    me: () => api.get('/auth/me'),
};

export const tasks = {
    getAll: () => api.get('/tasks/'),
    create: (data) => api.post('/tasks/', data),
    update: (id, data) => api.put(`/tasks/${id}`, data),
    delete: (id) => api.delete(`/tasks/${id}`),
};

export const habits = {
    getAll: () => api.get('/habits/'),
    create: (data) => api.post('/habits/', data),
    update: (id, data) => api.put(`/habits/${id}`, data),
    complete: (id) => api.post(`/habits/${id}/complete`),
    delete: (id) => api.delete(`/habits/${id}`),
};

export const planner = {
    generate: () => api.post('/plan/generate'),
    getToday: () => api.get('/plan/today'),
};

export const chat = {
    send: (message) => api.post('/chat/', { message }),
};

export default api;
