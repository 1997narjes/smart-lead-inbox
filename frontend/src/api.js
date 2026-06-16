import axios from "axios";

const API_URL = "http://localhost:5000/api";

// Ajoute automatiquement le token à chaque requête
axios.interceptors.request.use(config => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth
export const register = (data) => axios.post(`${API_URL}/auth/register`, data);
export const login    = (data) => axios.post(`${API_URL}/auth/login`, data);

// Leads
export const getLeads          = ()           => axios.get(`${API_URL}/leads`);
export const createLead        = (data)       => axios.post(`${API_URL}/leads`, data);
export const updateLeadStatus  = (id, status) => axios.patch(`${API_URL}/leads/${id}/status`, { status });