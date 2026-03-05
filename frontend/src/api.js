import axios from 'axios';

const BASE_URL = 'http://localhost:8000';

// ─── Admin Axios Instance ───────────────────────────────────────────────────
export const adminAxios = axios.create({ baseURL: BASE_URL });

adminAxios.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ─── Patient Axios Instance ─────────────────────────────────────────────────
export const patientAxios = axios.create({ baseURL: BASE_URL });

patientAxios.interceptors.request.use((config) => {
  const token = localStorage.getItem('patientToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ─── Doctor Axios Instance ──────────────────────────────────────────────────
export const doctorAxios = axios.create({ baseURL: BASE_URL });

doctorAxios.interceptors.request.use((config) => {
  const token = localStorage.getItem('doctorToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ─── Public Axios Instance (no token, for register/login) ───────────────────
export const publicAxios = axios.create({ baseURL: BASE_URL });