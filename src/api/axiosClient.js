// Axios Client Configuration
import axios from 'axios';

const axiosClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request Interceptor
axiosClient.interceptors.request.use(
    (config) => {
        // Có thể thêm token vào header ở đây
        const token = localStorage.getItem('auth_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response Interceptor
axiosClient.interceptors.response.use(
    (response) => {
        return response.data;
    },
    (error) => {
        if (error.response) {
            // Server đã trả về response với status code ngoài 2xx
            console.error('API Error:', error.response.data);

            // Xử lý lỗi authentication
            if (error.response.status === 401) {
                localStorage.removeItem('auth_token');
                window.location.href = '/admin.html';
            }
        } else if (error.request) {
            // Request đã được gửi nhưng không nhận được response
            console.error('Network Error:', error.request);
        } else {
            // Lỗi khác
            console.error('Error:', error.message);
        }
        return Promise.reject(error);
    }
);

export default axiosClient;
