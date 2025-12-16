import { useState } from 'react';
import './Auth.css';
import { useAuth } from '../context/AuthContext';

/**
 * Auth.jsx - Authentication Component
 * 
 * Features:
 * - Login and Sign Up forms with validation
 * - Theme toggle for dark/light mode
 * - Theme preference persisted via parent component
 * - Connected to backend API via AuthContext
 */

function Auth({ darkMode, setDarkMode }) {
  // Get auth methods from context
  const { login, register, loading: authLoading, error: authError, clearError } = useAuth();
  
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    phone: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');

  /**
   * Toggle between dark and light mode
   */
  const toggleTheme = () => {
    setDarkMode(prevMode => !prevMode);
  };

  // Validation functions
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password) => {
    // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return passwordRegex.test(password);
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(phone);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Email validation
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (!isLogin && !validatePassword(formData.password)) {
      newErrors.password = 'Password must be at least 8 characters with uppercase, lowercase, and number';
    }

    // Sign up specific validations
    if (!isLogin) {
      if (!formData.firstName) {
        newErrors.firstName = 'First name is required';
      }
      if (!formData.lastName) {
        newErrors.lastName = 'Last name is required';
      }
      if (!formData.phone) {
        newErrors.phone = 'Phone number is required';
      } else if (!validatePhone(formData.phone)) {
        newErrors.phone = 'Please enter a valid phone number';
      }
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setApiError('');
    clearError(); // Clear any previous auth errors

    try {
      let result;
      
      if (isLogin) {
        // ============================================
        // LOGIN - Use AuthContext
        // ============================================
        result = await login(formData.email, formData.password);
        console.log('Login result:', result);
        
        if (!result.success) {
          throw new Error(result.message || 'Login failed');
        }
        console.log('Login successful via AuthContext');
        // Navigation is handled by App.jsx based on isAuthenticated state
      } else {
        // ============================================
        // SIGNUP - Use AuthContext
        // ============================================
        const fullName = `${formData.firstName} ${formData.lastName}`.trim();
        
        result = await register({
          name: fullName,
          email: formData.email,
          phone: formData.phone,
          password: formData.password
        });
        console.log('Register result:', result);
        
        if (!result.success) {
          throw new Error(result.message || 'Registration failed');
        }
        console.log('Sign up successful via AuthContext');
        // Navigation is handled by App.jsx based on isAuthenticated state
      }
    } catch (error) {
      console.error('Auth error:', error.message);
      setApiError(error.message || 'Authentication failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
    setApiError('');
    clearError(); // Clear auth context errors too
    setFormData({
      email: '',
      password: '',
      confirmPassword: '',
      firstName: '',
      lastName: '',
      phone: ''
    });
    setErrors({});
  };

  /**
   * Handle demo login - fills form with demo credentials
   * User must have demo account in database to login
   */
  const handleDemoLogin = () => {
    // Pre-fill form data with demo credentials
    // Note: Demo account must exist in database
    setFormData({
      email: 'demo@telecom.com',
      password: 'Demo1234',
      confirmPassword: '',
      firstName: 'Demo',
      lastName: 'User',
      phone: '+1 (555) 000-0000'
    });
    setErrors({});
    setApiError('');
  };

  return (
    <div className="auth-container">
      {/* Theme Toggle Button - Top Right Corner */}
      <button 
        className="auth-theme-toggle" 
        onClick={toggleTheme}
        title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      >
        <span className={`theme-icon ${darkMode ? 'dark' : 'light'}`}>
          {darkMode ? '🌙' : '☀️'}
        </span>
      </button>

      <div className="auth-background">
        <div className="auth-orb auth-orb-1"></div>
        <div className="auth-orb auth-orb-2"></div>
        <div className="auth-orb auth-orb-3"></div>
      </div>

      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">
            <span className="auth-logo-icon">📡</span>
            <span className="auth-logo-text">TeleConnect</span>
          </div>
          <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
          <p>{isLogin ? 'Sign in to access your account' : 'Join us for the best telecom services'}</p>
        </div>

        {/* API Error Message */}
        {apiError && (
          <div className="api-error-message">
            <span className="error-icon">⚠️</span>
            {apiError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <>
              <div className="form-row-auth">
                <div className="form-group-auth">
                  <label htmlFor="firstName">First Name *</label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className={errors.firstName ? 'error' : ''}
                    placeholder="John"
                  />
                  {errors.firstName && <span className="error-message">{errors.firstName}</span>}
                </div>

                <div className="form-group-auth">
                  <label htmlFor="lastName">Last Name *</label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className={errors.lastName ? 'error' : ''}
                    placeholder="Doe"
                  />
                  {errors.lastName && <span className="error-message">{errors.lastName}</span>}
                </div>
              </div>

              <div className="form-group-auth">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={errors.phone ? 'error' : ''}
                  placeholder="+1 (555) 123-4567"
                />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </div>
            </>
          )}

          <div className="form-group-auth">
            <label htmlFor="email">Email Address *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'error' : ''}
              placeholder="your@email.com"
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          <div className="form-group-auth">
            <label htmlFor="password">Password *</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={errors.password ? 'error' : ''}
              placeholder="••••••••"
            />
            {errors.password && <span className="error-message">{errors.password}</span>}
            {!isLogin && !errors.password && (
              <span className="field-hint">At least 8 characters with uppercase, lowercase & number</span>
            )}
          </div>

          {!isLogin && (
            <div className="form-group-auth">
              <label htmlFor="confirmPassword">Confirm Password *</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={errors.confirmPassword ? 'error' : ''}
                placeholder="••••••••"
              />
              {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
            </div>
          )}

          {isLogin && (
            <div className="auth-options">
              <label className="remember-me">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <a href="#" className="forgot-password">Forgot password?</a>
            </div>
          )}

          <button 
            type="submit" 
            className="auth-submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <span className="loading-spinner">⟳</span>
            ) : (
              isLogin ? 'Sign In' : 'Create Account'
            )}
          </button>

          {isLogin && (
            <button 
              type="button" 
              className="demo-login-btn"
              onClick={handleDemoLogin}
            >
              Try Demo Login
            </button>
          )}
        </form>

        <div className="auth-divider">
          <span>or</span>
        </div>

        <div className="social-auth">
          <button type="button" className="social-btn google-btn">
            <span>🔍</span>
            Continue with Google
          </button>
          <button type="button" className="social-btn facebook-btn">
            <span>📘</span>
            Continue with Facebook
          </button>
        </div>

        <div className="auth-toggle">
          <p>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button type="button" onClick={toggleAuthMode} className="toggle-link">
              {isLogin ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        </div>

        <div className="auth-footer">
          <p>By continuing, you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a></p>
        </div>
      </div>
    </div>
  );
}

export default Auth;
