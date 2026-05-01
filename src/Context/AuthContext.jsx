import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Configure axios defaults
const api = axios.create({
  baseURL: 'https://demo.callnowus.com/api',
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  },
  withCredentials: true // Important for cookies
});

const getDashboardPath = (userType) => {
  switch(userType) {
    case 'admin':
      return '/admin-panel';
    case 'provider':
      return '/provider-panel';
    default:
      return '/';
  }
};

// Add token to requests from cookie only
api.interceptors.request.use(
  (config) => {
    // Only get token from cookie
    const token = Cookies.get('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for handling 401
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      // Clear invalid token
      Cookies.remove('auth_token');
      
      // Redirect to login if not already there
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    
    return Promise.reject(error);
  }
);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      setLoading(true);
      
      // Only check cookie for token
      const token = Cookies.get('auth_token');
      
      if (!token) {
        setUser(null);
        setIsAuthenticated(false);
        setLoading(false);
        return;
      }
      
      // Verify token with backend
      try {
        const response = await api.get('/user');
        
        if (response.data && response.data.data) {
          setUser(response.data.data);
          setIsAuthenticated(true);
        } else {
          // Invalid token
          Cookies.remove('auth_token');
          setUser(null);
          setIsAuthenticated(false);
        }
      } catch (apiError) {
        console.error('Token verification failed:', apiError);
        if (apiError.response?.status === 401) {
          // Token expired or invalid
          Cookies.remove('auth_token');
          setUser(null);
          setIsAuthenticated(false);
        } else {
          // Network error - don't clear token, but mark as not authenticated
          setUser(null);
          setIsAuthenticated(false);
        }
      }
    } catch (error) {
      console.error('Auth check error:', error);
      setUser(null);
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const response = await api.post('/login', {
        email,
        password,
        player_id: "2",
        loginfrom: "web"
      });

      if (response.data && response.data.data) {
        const userData = response.data.data;
        const token = userData.api_token;
        
        if (token) {
          // Store token ONLY in cookie with proper options
          Cookies.set('auth_token', token, { 
            expires: 7, 
            secure: true, 
            sameSite: 'strict',
            path: '/' // Ensure cookie is available across all paths
          });
        }
        
        // Store user data
        setUser(userData);
        setIsAuthenticated(true);

        const dashboardPath = getDashboardPath(userData.user_type);
        
        return { 
          success: true, 
          data: response.data,
          redirectTo: dashboardPath 
        };
      }
      return { success: false, error: 'Login failed' };
    } catch (error) {
      console.error('Login error:', error);
      return { 
        success: false, 
        error: error.response?.data?.message || error.response?.data?.error || 'Login failed. Please check your credentials.' 
      };
    }
  };

  const logout = async () => {
    try {
      const token = Cookies.get('auth_token');
      if (token) {
        // Call logout endpoint to invalidate token
        await api.post('/logout', {}, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Clear cookie only
      Cookies.remove('auth_token', { path: '/' });
      setUser(null);
      setIsAuthenticated(false);
    }
  };

  // Helper to make authenticated API calls
  const authFetch = async (url, options = {}) => {
    try {
      const token = Cookies.get('auth_token');
      
      const response = await api({
        url,
        ...options,
        headers: {
          ...options.headers,
          Authorization: token ? `Bearer ${token}` : undefined,
        }
      });
      return response;
    } catch (error) {
      if (error.response?.status === 401) {
        // Token expired - clear state
        Cookies.remove('auth_token', { path: '/' });
        setUser(null);
        setIsAuthenticated(false);
      }
      throw error;
    }
  };

  const value = {
    user,
    isAuthenticated,
    login,
    logout,
    loading,
    authFetch
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthFetch = () => {
  const { authFetch } = useAuth();
  return authFetch;
};