// utils/authSync.js
import Cookies from 'js-cookie';

export const syncAuthToken = () => {
  const localStorageToken = localStorage.getItem('auth_token');
  const cookieToken = Cookies.get('auth_token');
  
  // ONLY sync from cookie to localStorage (not the other way)
  // Cookie is the source of truth
  if (cookieToken && !localStorageToken) {
    localStorage.setItem('auth_token', cookieToken);
  }
  
  // Remove localStorage token if cookie doesn't exist
  if (!cookieToken && localStorageToken) {
    localStorage.removeItem('auth_token');
  }
};

// Helper to check if user is authenticated
export const isAuthenticated = () => {
  const token = Cookies.get('auth_token');
  return !!token;
};

// Helper to get auth headers
export const getAuthHeaders = () => {
  const token = Cookies.get('auth_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};