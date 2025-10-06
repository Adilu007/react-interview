/**
 * Token Manager Utility
 * Handles secure token storage and management
 * Uses sessionStorage instead of localStorage for better security
 */

const TOKEN_KEY = 'authToken';
const REFRESH_TOKEN_KEY = 'refreshToken';

export const tokenManager = {
  /**
   * Store authentication token securely
   * @param {string} token - JWT token
   * @param {string} refreshToken - Optional refresh token
   */
  setToken: (token, refreshToken = null) => {
    if (!token) {
      console.warn('Attempted to store null/undefined token');
      return;
    }
    
    try {
      sessionStorage.setItem(TOKEN_KEY, token);
      if (refreshToken) {
        sessionStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
      }
    } catch (error) {
      console.error('Failed to store token:', error);
    }
  },

  /**
   * Retrieve authentication token
   * @returns {string|null} JWT token or null if not found
   */
  getToken: () => {
    try {
      return sessionStorage.getItem(TOKEN_KEY);
    } catch (error) {
      console.error('Failed to retrieve token:', error);
      return null;
    }
  },

  /**
   * Get refresh token
   * @returns {string|null} Refresh token or null if not found
   */
  getRefreshToken: () => {
    try {
      return sessionStorage.getItem(REFRESH_TOKEN_KEY);
    } catch (error) {
      console.error('Failed to retrieve refresh token:', error);
      return null;
    }
  },

  /**
   * Remove all stored tokens
   */
  clearTokens: () => {
    try {
      sessionStorage.removeItem(TOKEN_KEY);
      sessionStorage.removeItem(REFRESH_TOKEN_KEY);
    } catch (error) {
      console.error('Failed to clear tokens:', error);
    }
  },

  /**
   * Check if token exists
   * @returns {boolean} True if token exists
   */
  hasToken: () => {
    return !!tokenManager.getToken();
  },

  /**
   * Check if token is expired (basic check)
   * @returns {boolean} True if token appears to be expired
   */
  isTokenExpired: () => {
    const token = tokenManager.getToken();
    if (!token) return true;

    try {
      // Basic JWT payload extraction (without verification)
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Date.now() / 1000;
      
      return payload.exp < currentTime;
    } catch (error) {
      console.error('Failed to parse token:', error);
      return true; // Assume expired if we can't parse
    }
  },

  /**
   * Get token with Bearer prefix for Authorization header
   * @returns {string|null} Formatted authorization header value
   */
  getAuthHeader: () => {
    const token = tokenManager.getToken();
    return token ? `Bearer ${token}` : null;
  }
};

export default tokenManager;