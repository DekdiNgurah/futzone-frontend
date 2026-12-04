import { create } from 'zustand';
import apiClient from '../api/apiClient';

const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem('user')) || null,
  token: localStorage.getItem('token') || null,
  loading: false,
  error: null,

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const response = await apiClient.post('/login', { email, password });
      const { access_token, user } = response.data;

      localStorage.setItem('token', access_token);
      localStorage.setItem('user', JSON.stringify(user));

      set({ user, token: access_token, loading: false });
      return true;
    } catch (err) {
      const message = err.response?.data?.message || 'Gagal login';
      set({ error: message, loading: false });
      return false;
    }
  },

  fetchMe: async () => {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
      const response = await apiClient.get('/me');
      localStorage.setItem('user', JSON.stringify(response.data.user));
      set({ user: response.data.user });
    } catch {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      set({ user: null, token: null });
    }
  },

  logout: async () => {
    try {
      await apiClient.post('/logout');
    } catch {
      // Abaikan jika token sudah kadaluarsa
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      set({ user: null, token: null });
    }
  },
}));

export default useAuthStore;