/**
 * AuthContext.jsx - Global Authentication State Management
 * 
 * Simplified version - no backend fetching on initial load
 */

import { createContext, useContext, useState, useEffect } from 'react';

// API base URL
const API_BASE_URL = 'http://localhost:5001/api';

// Create the Auth Context
const AuthContext = createContext(null);

/**
 * AuthProvider Component
 */
export function AuthProvider({ children }) {
  // State
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Clear error
  const clearError = () => setError(null);

  // Initialize from localStorage on mount
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('userData');
    
    if (storedToken && storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        setToken(storedToken);
        setUser(userData);
        setIsAuthenticated(true);
      } catch (e) {
        localStorage.removeItem('token');
        localStorage.removeItem('userData');
      }
    }
    
    setLoading(false);
  }, []);

  /**
   * Login user
   */
  const login = async (email, password) => {
    try {
      setError(null);

      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        const newToken = data.data.token;
        const userData = {
          _id: data.data._id,
          name: data.data.name,
          email: data.data.email,
          phone: data.data.phone,
          firstName: data.data.name?.split(' ')[0] || '',
          lastName: data.data.name?.split(' ').slice(1).join(' ') || '',
          fullName: data.data.name,
        };

        localStorage.setItem('token', newToken);
        localStorage.setItem('userData', JSON.stringify(userData));
        localStorage.setItem('isAuthenticated', 'true');

        setToken(newToken);
        setUser(userData);
        setIsAuthenticated(true);

        return { success: true, message: 'Login successful' };
      } else {
        setError(data.message || 'Login failed');
        return { success: false, message: data.message || 'Login failed' };
      }
    } catch (err) {
      setError(err.message || 'Network error');
      return { success: false, message: err.message || 'Network error' };
    }
  };

  /**
   * Register user
   * Sends signup data to backend API
   */
  const register = async (userData) => {
    try {
      setError(null);
      
      // Log the registration attempt (helps debug)
      console.log('Attempting registration for:', userData.email);
      console.log('API URL:', `${API_BASE_URL}/auth/register`);

      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          // Accept header tells server we expect JSON response
          'Accept': 'application/json',
        },
        body: JSON.stringify(userData),
        // credentials: 'include' is needed when using cookies/sessions
        // but our API uses JWT tokens, so it's optional here
      });

      console.log('Register response status:', response.status);

      const data = await response.json();
      console.log('Register response data:', data);

      if (response.ok && data.success) {
        const newToken = data.data.token;
        const newUser = {
          _id: data.data._id,
          name: data.data.name,
          email: data.data.email,
          phone: data.data.phone,
          firstName: data.data.name?.split(' ')[0] || '',
          lastName: data.data.name?.split(' ').slice(1).join(' ') || '',
          fullName: data.data.name,
        };

        localStorage.setItem('token', newToken);
        localStorage.setItem('userData', JSON.stringify(newUser));
        localStorage.setItem('isAuthenticated', 'true');

        setToken(newToken);
        setUser(newUser);
        setIsAuthenticated(true);

        return { success: true, message: 'Registration successful' };
      } else {
        // Show backend error message instead of generic error
        const errorMsg = data.message || 'Registration failed';
        console.error('Registration failed:', errorMsg);
        setError(errorMsg);
        return { success: false, message: errorMsg };
      }
    } catch (err) {
      // "Failed to fetch" usually means:
      // 1. Backend server is not running
      // 2. CORS is blocking the request
      // 3. Wrong API URL
      console.error('Registration network error:', err);
      
      let errorMsg = 'Network error';
      if (err.message === 'Failed to fetch') {
        errorMsg = 'Cannot connect to server. Please check if backend is running on port 5001.';
      } else {
        errorMsg = err.message || 'Network error';
      }
      
      setError(errorMsg);
      return { success: false, message: errorMsg };
    }
  };

  /**
   * Logout user
   */
  const logout = () => {
    setUser(null);
    setToken(null);
    setIsAuthenticated(false);
    setError(null);

    localStorage.removeItem('token');
    localStorage.removeItem('userData');
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userProfile');
  };

  /**
   * Load user from backend (for profile page)
   */
  const loadUser = async () => {
    const currentToken = token || localStorage.getItem('token');
    if (!currentToken) return;

    try {
      const response = await fetch(`${API_BASE_URL}/users/profile`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${currentToken}`,
        },
      });

      const data = await response.json();

      if (response.ok && data.success) {
        const userData = {
          ...data.data,
          firstName: data.data.name?.split(' ')[0] || '',
          lastName: data.data.name?.split(' ').slice(1).join(' ') || '',
          fullName: data.data.name,
        };
        setUser(userData);
        localStorage.setItem('userData', JSON.stringify(userData));
      }
    } catch (err) {
      console.error('Error loading user:', err);
    }
  };

  /**
   * Update profile
   */
  const updateProfile = async (profileData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/users/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(profileData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        const updatedUser = { ...user, ...data.data };
        setUser(updatedUser);
        localStorage.setItem('userData', JSON.stringify(updatedUser));
        return { success: true, message: 'Profile updated' };
      } else {
        return { success: false, message: data.message || 'Update failed' };
      }
    } catch (err) {
      return { success: false, message: err.message || 'Network error' };
    }
  };

  const value = {
    user,
    token,
    isAuthenticated,
    loading,
    error,
    login,
    register,
    logout,
    loadUser,
    updateProfile,
    clearError,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * useAuth Hook
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default AuthContext;
