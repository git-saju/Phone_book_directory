
import axios from 'axios';

// Create an axios instance
const api = axios.create({
    baseURL: 'http://localhost:8081/api', // Backend URL
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor for JWT token
api.interceptors.request.use(
    (config) => {
        // Get JWT token from localStorage
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add a response interceptor
api.interceptors.response.use(
    (response) => response,
    (error) => {
        // Handle 401 Unauthorized - redirect to login
        if (error.response && error.response.status === 401) {
            // Clear stored data
            localStorage.removeItem('token');
            localStorage.removeItem('user_data');
            // Optionally redirect to login
            // window.location.href = '/login';
        }
        console.error("API Error:", error.response || error.message);
        return Promise.reject(error);
    }
);

export default api;
