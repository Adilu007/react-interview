import axios from 'axios';
import tokenManager from '../../utils/tokenManager';

// Base API URL - should be moved to environment variables
const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://employee-react.onrender.com';

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10 second timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - automatically attach auth token
apiClient.interceptors.request.use(
  (config) => {
    // Attach authorization header if token exists
    const authHeader = tokenManager.getAuthHeader();
    if (authHeader) {
      config.headers.Authorization = authHeader;
    }

    // Log API calls in development
    if (process.env.NODE_ENV === 'development') {
      console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`);
    }

    return config;
  },
  (error) => {
    console.error('Request interceptor error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor - handle errors globally
apiClient.interceptors.response.use(
  (response) => {
    // Log successful responses in development
    if (process.env.NODE_ENV === 'development') {
      console.log(`✅ API Response: ${response.status} ${response.config.url}`);
    }

    return response;
  },
  (error) => {
    const { response, request, config } = error;

    // Handle different error scenarios
    if (response) {
      // Server responded with error status
      const { status, data } = response;
      
      console.error(`❌ API Error: ${status} ${config?.url}`, data);

      switch (status) {
        case 401:
          // Unauthorized - token expired or invalid
          console.warn('Authentication failed, clearing tokens');
          tokenManager.clearTokens();
          
          // Redirect to login (you might want to use a callback for this)
          if (window.location.pathname !== '/login') {
            window.location.href = '/login';
          }
          break;

        case 403:
          // Forbidden
          console.error('Access forbidden');
          break;

        case 404:
          console.error('Resource not found');
          break;

        case 422:
          // Validation errors
          console.error('Validation failed:', data);
          break;

        case 500:
          console.error('Internal server error');
          break;

        default:
          console.error(`HTTP ${status} Error:`, data?.message || 'Unknown error');
      }

      // Return a user-friendly error message
      const errorMessage = data?.message || `Request failed with status ${status}`;
      return Promise.reject(new Error(errorMessage));
    
    } else if (request) {
      // Network error - no response received
      console.error('Network error: No response received', request);
      return Promise.reject(new Error('Network error. Please check your internet connection.'));
    
    } else {
      // Something else happened
      console.error('Request setup error:', error.message);
      return Promise.reject(new Error('Request failed to send.'));
    }
  }
);

// Export configured axios instance
export default apiClient;

// Export convenience methods
export const api = {
  get: (url, config) => apiClient.get(url, config),
  post: (url, data, config) => apiClient.post(url, data, config),
  put: (url, data, config) => apiClient.put(url, data, config),
  patch: (url, data, config) => apiClient.patch(url, data, config),
  delete: (url, config) => apiClient.delete(url, config),
};