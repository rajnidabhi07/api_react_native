import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Optional: Interceptors
axiosInstance.interceptors.request.use(
  config => {
    // Add token here
    return config;
  },
  error => Promise.reject(error),
);

axiosInstance.interceptors.response.use(
  response => response,
  error => {
    console.log('API Error:', error);
    return Promise.reject(error);
  },
);

export default axiosInstance;
