/**
 * Profile.jsx - Complete User Profile & Settings Dashboard
 * 
 * This component provides a comprehensive user profile management system
 * with multiple sections: Overview, Personal Info, Security, Billing, and Settings.
 * 
 * Features:
 * - Dashboard-style layout with sidebar navigation
 * - Fetches user data from backend via AuthContext
 * - Editable profile information
 * - Real-time data persistence to backend
 * - Responsive design for mobile/desktop
 * - Smooth animations and transitions
 * 
 * User Data Handled:
 * - Full Name (First + Last)
 * - Email Address
 * - Phone Number
 * - Account Role
 * - Account Creation Date
 */

import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

function Profile({ onLogout, darkMode, setDarkMode }) {
  // ============================================
  // AUTH CONTEXT
  // ============================================
  const { user, loading: authLoading, loadUser, updateProfile, logout } = useAuth();
  // ============================================
  // STATE MANAGEMENT
  // ============================================
  
  // Current active section in the profile dashboard
  const [activeSection, setActiveSection] = useState('overview');
  
  // User authentication data (from AuthContext / backend)
  const [authUserData, setAuthUserData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    fullName: '',
    phone: '',
    role: '',
    createdAt: '',
    lastUpdated: ''
  });
  
  // Main profile data object (editable by user)
  const [profileData, setProfileData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    avatar: '👤',
    plan: 'Premium',
    memberSince: '2024',
    dataUsage: 75,
    callMinutes: 450,
    smsCount: 120,
    notifications: true,
    newsletter: true,
    twoFactorSMS: true,
    twoFactorEmail: false
  });
  
  // Temporary data for editing (allows cancel functionality)
  const [editData, setEditData] = useState({ ...profileData });
  
  // UI state for save operations
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState({ type: '', text: '' });
  
  // Mobile sidebar toggle
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Tab transition state
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Password change state
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [passwordError, setPasswordError] = useState('');

  // ============================================
  // EFFECTS
  // ============================================
  
  /**
   * Load user data from AuthContext on component mount
   * User data is fetched from backend via AuthContext
   */
  useEffect(() => {
    // Load fresh user data from backend
    const fetchUserData = async () => {
      try {
        await loadUser();
      } catch (error) {
        console.error('Error loading user data:', error);
      }
    };
    fetchUserData();
  }, [loadUser]);

  /**
   * Update local state when user data changes in context
   */
  useEffect(() => {
    console.log('User data from context:', user); // Debug log
    if (user) {
      // Parse name into firstName and lastName
      const nameParts = (user.name || '').split(' ');
      const firstName = nameParts[0] || '';
      const lastName = nameParts.slice(1).join(' ') || '';
      
      // Set auth user data from context
      const userData = {
        email: user.email || '',
        firstName: firstName,
        lastName: lastName,
        fullName: user.name || '',
        phone: user.phone || '',
        role: user.role || 'user',
        createdAt: user.createdAt || new Date().toISOString(),
        lastUpdated: new Date().toISOString()
      };
      setAuthUserData(userData);
      
      // Create initial profile data from user
      const initialProfile = {
        ...profileData,
        firstName: firstName,
        lastName: lastName,
        email: user.email || '',
        phone: user.phone || '',
        memberSince: user.createdAt 
          ? new Date(user.createdAt).getFullYear().toString()
          : new Date().getFullYear().toString()
      };
      
      // Check if there's additional profile data saved locally (for extra fields like address)
      const savedProfile = localStorage.getItem('userProfile');
      if (savedProfile) {
        const parsed = JSON.parse(savedProfile);
        // Merge: backend data takes precedence for core fields
        const mergedProfile = {
          ...initialProfile,
          // Keep local-only fields from saved profile
          address: parsed.address || '',
          city: parsed.city || '',
          state: parsed.state || '',
          zipCode: parsed.zipCode || '',
          country: parsed.country || 'United States',
          avatar: parsed.avatar || '👤',
          // Keep settings
          notifications: parsed.notifications ?? true,
          newsletter: parsed.newsletter ?? true,
          twoFactorSMS: parsed.twoFactorSMS ?? true,
          twoFactorEmail: parsed.twoFactorEmail ?? false
        };
        setProfileData(mergedProfile);
        setEditData(mergedProfile);
      } else {
        setProfileData(initialProfile);
        setEditData(initialProfile);
      }
    }
  }, [user]);

  // ============================================
  // HELPER FUNCTIONS
  // ============================================
  
  /**
   * Format a date string for display
   * @param {string} dateString - ISO date string
   * @param {boolean} includeTime - Whether to include time
   * @returns {string} Formatted date string
   */
  const formatDate = (dateString, includeTime = false) => {
    if (!dateString) return 'N/A';
    
    try {
      const date = new Date(dateString);
      const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        ...(includeTime && { hour: '2-digit', minute: '2-digit' })
      };
      return date.toLocaleDateString('en-US', options);
    } catch {
      return 'N/A';
    }
  };
  
  /**
   * Get account role display label
   * @param {string} role - User role from backend
   * @returns {string} Human-readable label
   */
  const getAccountTypeLabel = (role) => {
    switch (role) {
      case 'admin': return 'Administrator';
      case 'user': return 'Standard User';
      case 'premium': return 'Premium Account';
      default: return 'Standard Account';
    }
  };

  // ============================================
  // EVENT HANDLERS
  // ============================================
  
  /**
   * Handle input changes during editing
   * Updates the editData state (not profileData) to allow cancellation
   */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  /**
   * Handle password input changes
   */
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }));
    setPasswordError('');
  };

  /**
   * Save profile changes to backend and localStorage
   * Updates both backend (for core fields) and localStorage (for extended fields)
   */
  const handleSave = async () => {
    setIsSaving(true);
    setSaveMessage({ type: '', text: '' });
    
    try {
      // Prepare data for backend update (only fields the backend handles)
      const backendData = {
        name: `${editData.firstName} ${editData.lastName}`.trim(),
        phone: editData.phone
        // Note: email is typically not editable for security reasons
      };
      
      // Update backend via AuthContext
      await updateProfile(backendData);
      
      // Update main profile data
      setProfileData({ ...editData });
      
      // Save extended profile data to localStorage (address, settings, etc.)
      const extendedData = {
        address: editData.address,
        city: editData.city,
        state: editData.state,
        zipCode: editData.zipCode,
        country: editData.country,
        avatar: editData.avatar,
        notifications: editData.notifications,
        newsletter: editData.newsletter,
        twoFactorSMS: editData.twoFactorSMS,
        twoFactorEmail: editData.twoFactorEmail
      };
      localStorage.setItem('userProfile', JSON.stringify(extendedData));
      
      // Show success message
      setSaveMessage({ type: 'success', text: '✓ Profile updated successfully!' });
      setTimeout(() => setSaveMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      console.error('Error saving profile:', error);
      setSaveMessage({ type: 'error', text: '✗ Failed to update profile. Please try again.' });
      setTimeout(() => setSaveMessage({ type: '', text: '' }), 5000);
    } finally {
      setIsSaving(false);
    }
  };

  /**
   * Handle avatar selection
   */
  const selectAvatar = (emoji) => {
    setEditData(prev => ({ ...prev, avatar: emoji }));
  };

  /**
   * Handle password change submission
   */
  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    
    if (passwordData.newPassword.length < 8) {
      setPasswordError('Password must be at least 8 characters');
      return;
    }
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordError('Passwords do not match');
      return;
    }
    
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setSaveMessage({ type: 'success', text: '✓ Password changed successfully!' });
      setTimeout(() => setSaveMessage({ type: '', text: '' }), 3000);
    }, 1000);
  };

  /**
   * Handle section navigation with smooth transition
   */
  const navigateToSection = (section) => {
    if (section === activeSection) return;
    
    setIsTransitioning(true);
    
    // Wait for exit animation to complete
    setTimeout(() => {
      setActiveSection(section);
      setSidebarOpen(false);
      
      // Reset transition state after enter animation starts
      setTimeout(() => {
        setIsTransitioning(false);
      }, 50);
    }, 200);
  };

  // Avatar options for customization
  const avatarOptions = ['👤', '👨', '👩', '🧑', '👨‍💼', '👩‍💼', '🧑‍💻', '👨‍🔬', '👩‍🎓', '🦸', '👸', '🤴'];

  // ============================================
  // MENU ITEMS CONFIGURATION
  // ============================================
  const menuItems = [
    { id: 'overview', icon: '📊', label: 'Overview' },
    { id: 'personal', icon: '👤', label: 'Personal Info' },
    { id: 'security', icon: '🔒', label: 'Security' },
    { id: 'billing', icon: '💳', label: 'Billing' },
    { id: 'settings', icon: '⚙️', label: 'Settings' },
  ];

  // ============================================
  // RENDER SECTIONS
  // ============================================

  /**
   * Render the Overview section
   * Shows user summary, auth info from backend, usage stats
   */
  const renderOverview = () => (
    <div className="profile-section-content">
      <div className="section-header">
        <h2>Account Overview</h2>
        <p>Welcome back, {profileData.firstName || 'User'}! Here's your account summary.</p>
      </div>

      {/* User Summary Card */}
      <div className="user-summary-card">
        <div className="user-summary-avatar">{profileData.avatar}</div>
        <div className="user-summary-info">
          <h3>{profileData.firstName} {profileData.lastName}</h3>
          <p>{profileData.email}</p>
          <div className="user-badges">
            <span className="badge badge-plan">{profileData.plan} Plan</span>
            <span className="badge badge-member">Member since {profileData.memberSince}</span>
            <span className="badge badge-account">{getAccountTypeLabel(authUserData.role)}</span>
          </div>
        </div>
      </div>

      {/* Account Information Card - Shows auth data from backend */}
      <div className="info-card">
        <div className="info-card-header">
          <h3>📋 Account Information</h3>
          <span className="info-subtitle">Data from your account</span>
        </div>
        <div className="info-grid">
          <div className="info-item">
            <label>Full Name</label>
            <p>{authUserData.fullName || `${authUserData.firstName} ${authUserData.lastName}`.trim() || 'Not provided'}</p>
          </div>
          <div className="info-item">
            <label>Email Address</label>
            <p>{authUserData.email || 'Not provided'}</p>
          </div>
          <div className="info-item">
            <label>Phone Number</label>
            <p>{authUserData.phone || 'Not provided'}</p>
          </div>
          <div className="info-item">
            <label>Account Role</label>
            <p>{getAccountTypeLabel(authUserData.role)}</p>
          </div>
          <div className="info-item">
            <label>Account Created</label>
            <p>{formatDate(authUserData.createdAt)}</p>
          </div>
          <div className="info-item">
            <label>Last Updated</label>
            <p>{formatDate(authUserData.lastUpdated)}</p>
          </div>
        </div>
      </div>

      {/* Usage Statistics */}
      <div className="usage-stats-grid">
        <div className="usage-stat-card">
          <div className="stat-icon">📶</div>
          <div className="stat-content">
            <h4>Data Usage</h4>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${profileData.dataUsage}%` }}></div>
            </div>
            <p>{profileData.dataUsage}GB of 100GB used</p>
          </div>
        </div>
        <div className="usage-stat-card">
          <div className="stat-icon">📞</div>
          <div className="stat-content">
            <h4>Call Minutes</h4>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${(profileData.callMinutes / 1000) * 100}%` }}></div>
            </div>
            <p>{profileData.callMinutes} of 1000 mins used</p>
          </div>
        </div>
        <div className="usage-stat-card">
          <div className="stat-icon">💬</div>
          <div className="stat-content">
            <h4>SMS Messages</h4>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${(profileData.smsCount / 500) * 100}%` }}></div>
            </div>
            <p>{profileData.smsCount} of 500 SMS used</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="quick-stats-row">
        <div className="quick-stat">
          <span className="quick-stat-icon">📅</span>
          <div>
            <p className="quick-stat-label">Next Bill</p>
            <p className="quick-stat-value">Jan 15, 2025</p>
          </div>
        </div>
        <div className="quick-stat">
          <span className="quick-stat-icon">💰</span>
          <div>
            <p className="quick-stat-label">Amount Due</p>
            <p className="quick-stat-value">$49.99</p>
          </div>
        </div>
        <div className="quick-stat">
          <span className="quick-stat-icon">⭐</span>
          <div>
            <p className="quick-stat-label">Rewards</p>
            <p className="quick-stat-value">2,450 pts</p>
          </div>
        </div>
        <div className="quick-stat">
          <span className="quick-stat-icon">📱</span>
          <div>
            <p className="quick-stat-label">Devices</p>
            <p className="quick-stat-value">2 Active</p>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="activity-card">
        <h3>Recent Activity</h3>
        <div className="activity-list">
          <div className="activity-item">
            <span className="activity-icon">📞</span>
            <div className="activity-info">
              <p>Called +1 (555) 987-6543</p>
              <span>2 hours ago • 15 minutes</span>
            </div>
          </div>
          <div className="activity-item">
            <span className="activity-icon">📶</span>
            <div className="activity-info">
              <p>Used 2.5GB mobile data</p>
              <span>Today • Video streaming</span>
            </div>
          </div>
          <div className="activity-item">
            <span className="activity-icon">💳</span>
            <div className="activity-info">
              <p>Payment processed</p>
              <span>Dec 1, 2024 • $49.99</span>
            </div>
          </div>
          <div className="activity-item">
            <span className="activity-icon">🎁</span>
            <div className="activity-info">
              <p>Earned 100 reward points</p>
              <span>Nov 28, 2024</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  /**
   * Render the Personal Info section
   * Shows user data from registration and allows editing
   */
  const renderPersonalInfo = () => (
    <div className="profile-section-content">
      <div className="section-header">
        <h2>Personal Information</h2>
        <p>View and manage your personal details and contact information.</p>
      </div>

      {/* Registration Data Card - Data from backend */}
      <div className="info-card">
        <div className="info-card-header">
          <h3>📝 Registration Details</h3>
          <span className="info-subtitle">Information from your account</span>
        </div>
        <div className="info-grid">
          <div className="info-item">
            <label>Full Name</label>
            <p>{authUserData.fullName || `${authUserData.firstName} ${authUserData.lastName}`.trim() || 'Not provided'}</p>
          </div>
          <div className="info-item">
            <label>Email Address</label>
            <p>{authUserData.email || 'Not provided'}</p>
          </div>
          <div className="info-item">
            <label>Phone Number</label>
            <p>{authUserData.phone || 'Not provided'}</p>
          </div>
          <div className="info-item">
            <label>Account Role</label>
            <p>{getAccountTypeLabel(authUserData.role)}</p>
          </div>
        </div>
      </div>

      {/* Editable Personal Details Card */}
      <div className="info-card">
        <div className="info-card-header">
          <h3>👤 Profile Information</h3>
          <span className="info-subtitle">Editable in Settings</span>
        </div>
        <div className="info-grid">
          <div className="info-item">
            <label>First Name</label>
            <p>{profileData.firstName || 'Not set'}</p>
          </div>
          <div className="info-item">
            <label>Last Name</label>
            <p>{profileData.lastName || 'Not set'}</p>
          </div>
          <div className="info-item">
            <label>Email Address</label>
            <p>{profileData.email || 'Not set'}</p>
          </div>
          <div className="info-item">
            <label>Phone Number</label>
            <p>{profileData.phone || 'Not set'}</p>
          </div>
        </div>
      </div>

      {/* Address Card */}
      <div className="info-card">
        <div className="info-card-header">
          <h3>📍 Address Information</h3>
        </div>
        <div className="info-grid">
          <div className="info-item full-width">
            <label>Street Address</label>
            <p>{profileData.address || 'Not provided'}</p>
          </div>
          <div className="info-item">
            <label>City</label>
            <p>{profileData.city || 'Not provided'}</p>
          </div>
          <div className="info-item">
            <label>State</label>
            <p>{profileData.state || 'Not provided'}</p>
          </div>
          <div className="info-item">
            <label>ZIP Code</label>
            <p>{profileData.zipCode || 'Not provided'}</p>
          </div>
          <div className="info-item">
            <label>Country</label>
            <p>{profileData.country}</p>
          </div>
        </div>
      </div>

      {/* Account Info */}
      <div className="info-card">
        <div className="info-card-header">
          <h3>📋 Account Details</h3>
        </div>
        <div className="info-grid">
          <div className="info-item">
            <label>Account Role</label>
            <p>{getAccountTypeLabel(authUserData.role)}</p>
          </div>
          <div className="info-item">
            <label>Account Created</label>
            <p>{formatDate(authUserData.createdAt)}</p>
          </div>
          <div className="info-item">
            <label>Current Plan</label>
            <p>{profileData.plan}</p>
          </div>
          <div className="info-item">
            <label>Account Status</label>
            <p><span className="status-active">● Active</span></p>
          </div>
        </div>
      </div>
    </div>
  );

  /**
   * Render the Security section
   * Password change and 2FA settings
   */
  const renderSecurity = () => (
    <div className="profile-section-content">
      <div className="section-header">
        <h2>Security Settings</h2>
        <p>Manage your password and security preferences.</p>
      </div>

      {/* Change Password Card */}
      <div className="info-card">
        <div className="info-card-header">
          <h3>🔑 Change Password</h3>
        </div>
        <form onSubmit={handlePasswordSubmit} className="password-form">
          <div className="form-group">
            <label>Current Password</label>
            <input
              type="password"
              name="currentPassword"
              value={passwordData.currentPassword}
              onChange={handlePasswordChange}
              placeholder="Enter current password"
            />
          </div>
          <div className="form-group">
            <label>New Password</label>
            <input
              type="password"
              name="newPassword"
              value={passwordData.newPassword}
              onChange={handlePasswordChange}
              placeholder="Enter new password"
            />
            <span className="field-hint">At least 8 characters with uppercase, lowercase & number</span>
          </div>
          <div className="form-group">
            <label>Confirm New Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={passwordData.confirmPassword}
              onChange={handlePasswordChange}
              placeholder="Confirm new password"
            />
          </div>
          {passwordError && <p className="error-message">{passwordError}</p>}
          <button type="submit" className="btn btn-primary" disabled={isSaving}>
            {isSaving ? '⟳ Updating...' : 'Update Password'}
          </button>
        </form>
      </div>

      {/* Two-Factor Authentication */}
      <div className="info-card">
        <div className="info-card-header">
          <h3>🛡️ Two-Factor Authentication</h3>
        </div>
        <p className="card-description">Add an extra layer of security to your account.</p>
        <div className="security-toggles">
          <div className="toggle-row">
            <div className="toggle-info">
              <span className="toggle-icon">📱</span>
              <div>
                <p className="toggle-label">SMS Authentication</p>
                <p className="toggle-description">Receive codes via text message</p>
              </div>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                name="twoFactorSMS"
                checked={editData.twoFactorSMS} 
                onChange={handleChange}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
          <div className="toggle-row">
            <div className="toggle-info">
              <span className="toggle-icon">✉️</span>
              <div>
                <p className="toggle-label">Email Authentication</p>
                <p className="toggle-description">Receive codes via email</p>
              </div>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                name="twoFactorEmail"
                checked={editData.twoFactorEmail} 
                onChange={handleChange}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>
      </div>

      {/* Active Sessions */}
      <div className="info-card">
        <div className="info-card-header">
          <h3>💻 Active Sessions</h3>
        </div>
        <div className="sessions-list">
          <div className="session-item">
            <span className="session-icon">💻</span>
            <div className="session-info">
              <p>Chrome on Windows</p>
              <span>Current session • Active now</span>
            </div>
            <span className="current-session-badge">Current</span>
          </div>
          <div className="session-item">
            <span className="session-icon">📱</span>
            <div className="session-info">
              <p>Safari on iPhone</p>
              <span>Last active 2 days ago</span>
            </div>
            <button className="btn-logout-session">Logout</button>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="info-card danger-card">
        <div className="info-card-header">
          <h3>⚠️ Danger Zone</h3>
        </div>
        <p className="card-description">Permanently delete your account and all data.</p>
        <button className="btn btn-danger">Delete Account</button>
      </div>
    </div>
  );

  /**
   * Render the Billing section
   * Current plan, payment methods, and billing history
   */
  const renderBilling = () => (
    <div className="profile-section-content">
      <div className="section-header">
        <h2>Billing & Payments</h2>
        <p>Manage your subscription and payment details.</p>
      </div>

      {/* Current Plan Card */}
      <div className="plan-card-large">
        <div className="plan-card-header">
          <div>
            <h3>{profileData.plan} Plan</h3>
            <p>Your current subscription</p>
          </div>
          <div className="plan-price">
            <span className="price">$49.99</span>
            <span className="period">/month</span>
          </div>
        </div>
        <div className="plan-features-list">
          <div className="plan-feature">✓ Unlimited Calls</div>
          <div className="plan-feature">✓ 100GB High-Speed Data</div>
          <div className="plan-feature">✓ 500 SMS Messages</div>
          <div className="plan-feature">✓ International Roaming</div>
          <div className="plan-feature">✓ 24/7 Priority Support</div>
        </div>
        <div className="plan-actions">
          <button className="btn btn-secondary">Change Plan</button>
          <button className="btn btn-outline">Cancel Subscription</button>
        </div>
      </div>

      {/* Payment Method */}
      <div className="info-card">
        <div className="info-card-header">
          <h3>💳 Payment Method</h3>
          <button className="btn-link">+ Add New</button>
        </div>
        <div className="payment-card">
          <div className="card-visual">
            <span className="card-brand">VISA</span>
            <span className="card-number">•••• •••• •••• 4242</span>
          </div>
          <div className="card-details">
            <p>Expires 12/2026</p>
            <span className="default-badge">Default</span>
          </div>
        </div>
      </div>

      {/* Billing History */}
      <div className="info-card">
        <div className="info-card-header">
          <h3>📜 Billing History</h3>
        </div>
        <div className="billing-table-wrapper">
          <table className="billing-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Invoice</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Dec 1, 2024</td>
                <td>Monthly Plan - Premium</td>
                <td>$49.99</td>
                <td><span className="status-paid">Paid</span></td>
                <td><button className="btn-icon">📄</button></td>
              </tr>
              <tr>
                <td>Nov 1, 2024</td>
                <td>Monthly Plan - Premium</td>
                <td>$49.99</td>
                <td><span className="status-paid">Paid</span></td>
                <td><button className="btn-icon">📄</button></td>
              </tr>
              <tr>
                <td>Oct 1, 2024</td>
                <td>Monthly Plan - Premium</td>
                <td>$49.99</td>
                <td><span className="status-paid">Paid</span></td>
                <td><button className="btn-icon">📄</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  /**
   * Render the Settings section
   * Edit profile, avatar, and preferences
   */
  const renderSettings = () => (
    <div className="profile-section-content">
      <div className="section-header">
        <h2>Account Settings</h2>
        <p>Customize your profile and preferences.</p>
      </div>

      {/* Avatar Selection */}
      <div className="info-card">
        <div className="info-card-header">
          <h3>🎨 Profile Avatar</h3>
        </div>
        <div className="avatar-settings">
          <div className="current-avatar-large">{editData.avatar}</div>
          <div className="avatar-grid">
            {avatarOptions.map((emoji, index) => (
              <button
                key={index}
                className={`avatar-option ${editData.avatar === emoji ? 'selected' : ''}`}
                onClick={() => selectAvatar(emoji)}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Edit Profile Form */}
      <div className="info-card">
        <div className="info-card-header">
          <h3>✏️ Edit Profile</h3>
        </div>
        <form className="settings-form">
          <div className="form-row">
            <div className="form-group">
              <label>First Name</label>
              <input
                type="text"
                name="firstName"
                value={editData.firstName}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Last Name</label>
              <input
                type="text"
                name="lastName"
                value={editData.lastName}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={editData.email}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={editData.phone}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="form-group">
            <label>Street Address</label>
            <input
              type="text"
              name="address"
              value={editData.address}
              onChange={handleChange}
              placeholder="Enter your address"
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>City</label>
              <input
                type="text"
                name="city"
                value={editData.city}
                onChange={handleChange}
                placeholder="City"
              />
            </div>
            <div className="form-group">
              <label>State</label>
              <input
                type="text"
                name="state"
                value={editData.state}
                onChange={handleChange}
                placeholder="State"
              />
            </div>
            <div className="form-group">
              <label>ZIP Code</label>
              <input
                type="text"
                name="zipCode"
                value={editData.zipCode}
                onChange={handleChange}
                placeholder="ZIP"
              />
            </div>
          </div>
          <div className="form-group">
            <label>Country</label>
            <select name="country" value={editData.country} onChange={handleChange}>
              <option value="United States">United States</option>
              <option value="Canada">Canada</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="Australia">Australia</option>
              <option value="India">India</option>
            </select>
          </div>
        </form>
      </div>

      {/* Appearance */}
      <div className="info-card">
        <div className="info-card-header">
          <h3>🎨 Appearance</h3>
        </div>
        <div className="preferences-list">
          <div className="toggle-row theme-toggle-row">
            <div className="toggle-info">
              <span className="toggle-icon">{darkMode ? '🌙' : '☀️'}</span>
              <div>
                <p className="toggle-label">Dark Mode</p>
                <p className="toggle-description">Switch between light and dark theme</p>
              </div>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={darkMode} 
                onChange={() => setDarkMode(!darkMode)}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>
      </div>

      {/* Preferences */}
      <div className="info-card">
        <div className="info-card-header">
          <h3>🔔 Notification Preferences</h3>
        </div>
        <div className="preferences-list">
          <div className="toggle-row">
            <div className="toggle-info">
              <span className="toggle-icon">🔔</span>
              <div>
                <p className="toggle-label">Push Notifications</p>
                <p className="toggle-description">Receive alerts about your account</p>
              </div>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                name="notifications"
                checked={editData.notifications} 
                onChange={handleChange}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
          <div className="toggle-row">
            <div className="toggle-info">
              <span className="toggle-icon">📧</span>
              <div>
                <p className="toggle-label">Newsletter</p>
                <p className="toggle-description">Receive promotional emails and updates</p>
              </div>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                name="newsletter"
                checked={editData.newsletter} 
                onChange={handleChange}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="settings-actions">
        <button className="btn btn-primary btn-large" onClick={handleSave} disabled={isSaving}>
          {isSaving ? '⟳ Saving Changes...' : '💾 Save All Changes'}
        </button>
      </div>
    </div>
  );

  /**
   * Render the active section based on state
   */
  const renderActiveSection = () => {
    switch (activeSection) {
      case 'overview':
        return renderOverview();
      case 'personal':
        return renderPersonalInfo();
      case 'security':
        return renderSecurity();
      case 'billing':
        return renderBilling();
      case 'settings':
        return renderSettings();
      default:
        return renderOverview();
    }
  };

  // ============================================
  // MAIN RENDER
  // ============================================
  
  // Show loading state while fetching user data
  if (authLoading && !user) {
    return (
      <div className="profile-dashboard">
        <div className="profile-loading">
          <div className="loading-spinner"></div>
          <p>Loading profile data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-dashboard">
      {/* Success/Error Message Toast */}
      {saveMessage.text && (
        <div className={`toast-message ${saveMessage.type}`}>
          {saveMessage.text}
        </div>
      )}

      {/* Mobile Overlay */}
      <div 
        className={`sidebar-overlay ${sidebarOpen ? 'active' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Mobile Sidebar Toggle */}
      <button 
        className={`sidebar-toggle-mobile ${sidebarOpen ? 'open' : ''}`}
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label="Toggle menu"
      >
        <span className="hamburger-line"></span>
        <span className="hamburger-line"></span>
        <span className="hamburger-line"></span>
      </button>

      {/* Mobile Header Bar */}
      <div className="mobile-header">
        <div className="mobile-header-user" onClick={() => setSidebarOpen(true)}>
          <span className="mobile-avatar">{profileData.avatar}</span>
          <span className="mobile-section-title">
            {menuItems.find(item => item.id === activeSection)?.label || 'Overview'}
          </span>
        </div>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`profile-sidebar ${sidebarOpen ? 'open' : ''}`}>
        {/* Mobile Close Button */}
        <button 
          className="sidebar-close-btn"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close menu"
        >
          ✕
        </button>

        {/* User Mini Profile */}
        <div className="sidebar-user">
          <div className="sidebar-avatar">{profileData.avatar}</div>
          <div className="sidebar-user-info">
            <h4>{profileData.firstName} {profileData.lastName}</h4>
            <p>{profileData.email}</p>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="sidebar-nav">
          {menuItems.map((item, index) => (
            <button
              key={item.id}
              className={`sidebar-nav-item ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => navigateToSection(item.id)}
              style={{ '--item-index': index }}
            >
              <span className="nav-item-icon">{item.icon}</span>
              <span className="nav-item-label">{item.label}</span>
              {activeSection === item.id && <span className="nav-active-indicator" />}
            </button>
          ))}
          
          {/* Logout Button */}
          <button 
            className="sidebar-nav-item logout-item"
            onClick={onLogout}
            style={{ '--item-index': menuItems.length }}
          >
            <span className="nav-item-icon">🚪</span>
            <span className="nav-item-label">Logout</span>
          </button>
        </nav>

        {/* Help Section */}
        <div className="sidebar-help">
          <p>Need help?</p>
          <a href="#">Contact Support</a>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="profile-main">
        <div className={`profile-content-wrapper ${isTransitioning ? 'transitioning' : ''}`}>
          {renderActiveSection()}
        </div>
      </main>
    </div>
  );
}

export default Profile;
