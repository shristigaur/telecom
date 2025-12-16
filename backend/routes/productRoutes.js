/**
 * Product Routes
 * Handles product CRUD endpoints
 */

const express = require('express');
const router = express.Router();

// Import controller functions
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');

// Import auth middleware (for protected routes)
const { protect } = require('../middleware/authMiddleware');

/**
 * @route   GET /api/products
 * @desc    Get all products (with optional filters)
 * @access  Public
 */
router.get('/', getProducts);

/**
 * @route   GET /api/products/:id
 * @desc    Get single product by ID
 * @access  Public
 */
router.get('/:id', getProductById);

/**
 * @route   POST /api/products
 * @desc    Create a new product
 * @access  Private (Admin-ready - add admin middleware later)
 */
router.post('/', protect, createProduct);

/**
 * @route   PUT /api/products/:id
 * @desc    Update a product
 * @access  Private (Admin-ready - add admin middleware later)
 */
router.put('/:id', protect, updateProduct);

/**
 * @route   DELETE /api/products/:id
 * @desc    Delete a product
 * @access  Private (Admin-ready - add admin middleware later)
 */
router.delete('/:id', protect, deleteProduct);

module.exports = router;
