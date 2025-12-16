/**
 * User Routes
 * Handles user profile endpoints
 */

const express = require('express');
const router = express.Router();

// Import controller functions
const {
  getUserProfile,
  updateUserProfile,
} = require('../controllers/userController');

// Import auth middleware
const { protect } = require('../middleware/authMiddleware');

/**
 * @route   GET /api/users/profile
 * @desc    Get user profile
 * @access  Private
 */
router.get('/profile', protect, getUserProfile);

/**
 * @route   PUT /api/users/profile
 * @desc    Update user profile
 * @access  Private
 */
router.put('/profile', protect, updateUserProfile);

module.exports = router;
