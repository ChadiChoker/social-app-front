import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL;

// create an instance of axios
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const PUBLIC_ROUTES = ['/login', '/register'];

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token'); 
  if (token && !PUBLIC_ROUTES.includes(config.url)) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));


api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      console.error('Unauthorized: Token expired or invalid.');
    window.location = '/login'
    }
    return Promise.reject(error);
  }
);

export default api;
