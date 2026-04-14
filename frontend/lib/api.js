import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({ baseURL: API_BASE });

// Attach JWT on every request if present
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ── Auth ──────────────────────────────────────────────────────────────────────
export const register = (data) => api.post('/auth/register', data);
export const login = (data) => api.post('/auth/login', data);
export const getMe = () => api.get('/auth/me');

// ── Services ──────────────────────────────────────────────────────────────────
export const getServices = () => api.get('/services');
export const getService = (id) => api.get(`/services/${id}`);

// ── Bookings ──────────────────────────────────────────────────────────────────
export const createBooking = (data) => api.post('/bookings', data);
export const getMyBookings = () => api.get('/bookings/my');
export const cancelBooking = (id) => api.patch(`/bookings/${id}/cancel`);
export const getAvailableSlots = (serviceId, date) =>
  api.get('/bookings/slots', { params: { serviceId, date } });

export default api;
