/**
 * Database Configuration
 * Handles MongoDB Atlas connection using Mongoose
 */

const mongoose = require('mongoose');

/**
 * Connect to MongoDB Atlas
 * Uses the MONGO_URI from environment variables
 */
const connectDB = async () => {
  try {
    // Connect to MongoDB
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    // Exit process with failure
    process.exit(1);
  }
};

module.exports = connectDB;
