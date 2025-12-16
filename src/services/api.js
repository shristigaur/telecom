/**
 * API Service
 * Handles all API calls to the backend server
 */

// Backend API base URL
const API_BASE_URL = 'http://localhost:5001/api';

/**
 * Get stored auth token from localStorage
 */
const getToken = () => {
  return localStorage.getItem('token');
};

/**
 * Set auth token in localStorage
 */
const setToken = (token) => {
  localStorage.setItem('token', token);
};

/**
 * Remove auth token from localStorage
 */
const removeToken = () => {
  localStorage.removeItem('token');
};

/**
 * Get authorization headers
 */
const getAuthHeaders = () => {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

/**
 * Handle API response
 */
const handleResponse = async (response) => {
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }
  
  return data;
};

// ============================================
// AUTH API
// ============================================

/**
 * Register a new user
 * @param {Object} userData - { name, email, phone, password }
 */
export const registerUser = async (userData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    const data = await handleResponse(response);
    
    // Store token and user data
    if (data.success && data.data.token) {
      setToken(data.data.token);
      localStorage.setItem('user', JSON.stringify(data.data));
    }
    
    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Login user
 * @param {Object} credentials - { email, password }
 */
export const loginUser = async (credentials) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    const data = await handleResponse(response);
    
    // Store token and user data
    if (data.success && data.data.token) {
      setToken(data.data.token);
      localStorage.setItem('user', JSON.stringify(data.data));
    }
    
    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Logout user
 */
export const logoutUser = () => {
  removeToken();
  localStorage.removeItem('user');
};

/**
 * Check if user is logged in
 */
export const isLoggedIn = () => {
  return !!getToken();
};

/**
 * Get current user from localStorage
 */
export const getCurrentUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

// ============================================
// USER API
// ============================================

/**
 * Get user profile
 */
export const getUserProfile = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/users/profile`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
      },
    });

    return await handleResponse(response);
  } catch (error) {
    throw error;
  }
};

/**
 * Update user profile
 * @param {Object} userData - { name, email, phone, password }
 */
export const updateUserProfile = async (userData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/users/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
      },
      body: JSON.stringify(userData),
    });

    const data = await handleResponse(response);
    
    // Update stored user data
    if (data.success && data.data) {
      const currentUser = getCurrentUser();
      localStorage.setItem('user', JSON.stringify({ ...currentUser, ...data.data }));
    }
    
    return data;
  } catch (error) {
    throw error;
  }
};

// ============================================
// PRODUCTS API
// ============================================

/**
 * Get all products
 * @param {Object} params - { category, search, page, limit }
 */
export const getProducts = async (params = {}) => {
  try {
    const queryString = new URLSearchParams(params).toString();
    const url = queryString 
      ? `${API_BASE_URL}/products?${queryString}` 
      : `${API_BASE_URL}/products`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    return await handleResponse(response);
  } catch (error) {
    throw error;
  }
};

/**
 * Get single product by ID
 * @param {string} id - Product ID
 */
export const getProductById = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    return await handleResponse(response);
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new product (requires auth)
 * @param {Object} productData - { title, description, price, category, image }
 */
export const createProduct = async (productData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
      },
      body: JSON.stringify(productData),
    });

    return await handleResponse(response);
  } catch (error) {
    throw error;
  }
};

/**
 * Update a product (requires auth)
 * @param {string} id - Product ID
 * @param {Object} productData - { title, description, price, category, image }
 */
export const updateProduct = async (id, productData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
      },
      body: JSON.stringify(productData),
    });

    return await handleResponse(response);
  } catch (error) {
    throw error;
  }
};

/**
 * Delete a product (requires auth)
 * @param {string} id - Product ID
 */
export const deleteProduct = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
      },
    });

    return await handleResponse(response);
  } catch (error) {
    throw error;
  }
};

// Export token utilities for use in other files
export { getToken, setToken, removeToken };
