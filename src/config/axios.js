import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10_000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const skipAuth = config.skipAuth === true;
  const token = skipAuth ? null : localStorage.getItem('accessToken');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && !error.config?.skipAuth) {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('toolshare:user');
      sessionStorage.removeItem('toolshare:redirect');
      globalThis.dispatchEvent(new Event('toolshare:session-expired'));
    } else if (error.response?.status === 403) {
      globalThis.dispatchEvent(new Event('toolshare:access-forbidden'));
    }
    return Promise.reject(error);
  }
);

export default apiClient;
