import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import { BOMDashboardData } from '../types/dashboard';

// Configure axios instance
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:3000',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      sessionStorage.removeItem('authToken');
      localStorage.removeItem('userInfo');
      sessionStorage.removeItem('userInfo');
      // Only redirect if not already on login page
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Helper function to decode JWT token
const decodeJWT = (token: string) => {
  console.log('Attempting to decode JWT token...');

  // Method 1: Use jwt-decode library
  try {
    console.log('Trying jwt-decode library...');
    const result = jwtDecode(token);
    console.log('jwt-decode success:', result);
    return result;
  } catch (error) {
    console.error('Error decoding JWT with jwt-decode:', error);
  }

  // Method 2: Manual decoding with padding
  try {
    console.log('Trying manual decode with padding...');
    const base64Url = token.split('.')[1];
    let base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');

    // Add padding to make the string length a multiple of 4
    while (base64.length % 4) {
      base64 += '=';
    }

    const jsonPayload = atob(base64);
    const result = JSON.parse(jsonPayload);
    console.log('Manual decode success:', result);
    return result;
  } catch (fallbackError) {
    console.error('Error with manual JWT decoding:', fallbackError);
  }

  // Method 3: Simple manual decoding without complex encoding
  try {
    console.log('Trying simple manual decode...');
    const parts = token.split('.');
    if (parts.length !== 3) {
      throw new Error('Invalid JWT format');
    }

    const payload = parts[1];
    const decoded = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
    const result = JSON.parse(decoded);
    console.log('Simple decode success:', result);
    return result;
  } catch (simpleError) {
    console.error('Error with simple JWT decoding:', simpleError);
  }

  console.error('All JWT decode methods failed');
  return null;
};

// Authentication API
export const authApi = {
  login: async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    const { access_token } = response.data.data;

    // Store token
    localStorage.setItem('authToken', access_token);

    // Decode token to get user info
    console.log('Raw JWT Token:', access_token);
    const tokenPayload = decodeJWT(access_token);
    console.log('JWT Token Payload:', tokenPayload);

    // Ensure we have a valid payload
    if (!tokenPayload) {
      throw new Error('Failed to decode JWT token');
    }

    const user = {
      email: tokenPayload.email || email,
      role: tokenPayload.role || 'user'
    };
    console.log('Created user object:', user);
    console.log('Token payload role:', tokenPayload.role);
    console.log('Final user role:', user.role);
    console.log('Role type:', typeof user.role);

    // Validate that we have the required role
    if (!tokenPayload.role) {
      throw new Error('JWT token does not contain role information');
    }

    localStorage.setItem('userInfo', JSON.stringify(user));

    return { token: access_token, user };
  },

  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('authToken');
      sessionStorage.removeItem('authToken');
      localStorage.removeItem('userInfo');
      sessionStorage.removeItem('userInfo');
    }
  },

  getCurrentUser: () => {
    const userInfo = localStorage.getItem('userInfo') || sessionStorage.getItem('userInfo');
    return userInfo ? JSON.parse(userInfo) : null;
  },

  isAuthenticated: () => {
    return !!(localStorage.getItem('authToken') || sessionStorage.getItem('authToken'));
  }
};

// Dashboard API
export const dashboardApi = {
  // Get complete BOM dashboard data
  getBOMDashboard: async (): Promise<BOMDashboardData> => {
    console.log('Calling BOM dashboard API...');
    const response = await api.get('/bom/dashboard');
    console.log('BOM dashboard API response:', response.data);

    // Backend returns {statusCode, message, data}, we need the data part
    if (response.data && response.data.data) {
      return response.data.data;
    }

    // Fallback if response structure is different
    return response.data;
  },

  // Get individual dashboard sections
  getProjectOverview: async () => {
    const response = await api.get('/bom/dashboard/overview');
    return response.data.data || response.data;
  },

  getSystemProgress: async () => {
    const response = await api.get('/bom/dashboard/system-progress');
    return response.data.data || response.data;
  },

  getSpacePerformance: async () => {
    const response = await api.get('/bom/dashboard/space-performance');
    return response.data.data || response.data;
  },

  getPMPerformance: async () => {
    const response = await api.get('/bom/dashboard/pm-performance');
    return response.data.data || response.data;
  },

  getRiskProjects: async () => {
    const response = await api.get('/bom/dashboard/risk-projects');
    return response.data.data || response.data;
  },

  getKPIMetrics: async () => {
    const response = await api.get('/bom/dashboard/kpi-metrics');
    return response.data.data || response.data;
  },

  getWeeklyProgress: async () => {
    const response = await api.get('/bom/dashboard/weekly-progress');
    return response.data.data || response.data;
  }
};

export default api;
