/**
 * Product Model
 * Defines the schema for product data in MongoDB
 */

const mongoose = require('mongoose');

// Define the Product Schema
const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a product title'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Please provide a product description'],
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    price: {
      type: Number,
      required: [true, 'Please provide a product price'],
      min: [0, 'Price cannot be negative'],
    },
    category: {
      type: String,
      required: [true, 'Please provide a product category'],
      enum: {
        values: ['phones', 'routers', 'accessories', 'plans', 'other'],
        message: 'Please select a valid category',
      },
    },
    image: {
      type: String,
      default: 'https://via.placeholder.com/300x200?text=Product+Image',
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt fields
  }
);

// Create and export the Product model
const Product = mongoose.model('Product', productSchema);

module.exports = Product;
