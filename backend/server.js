/**
 * Vikas TeleCom Backend Server
 * Main entry point for the Express API
 */

// Load environment variables first
require('dotenv').config();

const express = require('express');
const cors = require('cors');

// Import database connection
const connectDB = require('./config/db');

// Import routes
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');

// Import middleware
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

// Initialize Express app
const app = express();

// Connect to MongoDB
connectDB();

// ============================================
// MIDDLEWARE CONFIGURATION
// ============================================

// CORS Configuration - Allow multiple Vite dev server ports
// This is needed because Vite may use port 5173 or 5174
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:5174',
  process.env.CLIENT_URL,
].filter(Boolean); // Remove undefined values

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (like mobile apps or curl)
      if (!origin) return callback(null, true);
      
      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        console.log('CORS blocked origin:', origin);
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// Parse JSON request bodies (needed for POST/PUT requests with JSON data)
app.use(express.json());

// Parse URL-encoded request bodies (for form submissions)
app.use(express.urlencoded({ extended: true }));

// Request logging middleware - helps debug API calls
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  if (req.method === 'POST' || req.method === 'PUT') {
    // Log request body (hide password for security)
    const logBody = { ...req.body };
    if (logBody.password) logBody.password = '***HIDDEN***';
    console.log('Request body:', logBody);
  }
  next();
});

// ============================================
// API ROUTES
// ============================================

// Welcome route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '🚀 Welcome to Vikas TeleCom API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      users: '/api/users',
      products: '/api/products',
    },
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is healthy',
    timestamp: new Date().toISOString(),
  });
});

// Mount routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);

// ============================================
// ERROR HANDLING
// ============================================

// Handle 404 - Route not found
app.use(notFound);

// Global error handler
app.use(errorHandler);

// ============================================
// START SERVER
// ============================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log('');
  console.log('╔════════════════════════════════════════════════════╗');
  console.log('║                                                    ║');
  console.log('║   🚀 VIKAS TELECOM API SERVER                      ║');
  console.log('║                                                    ║');
  console.log(`║   Server running in ${process.env.NODE_ENV || 'development'} mode               ║`);
  console.log(`║   Port: ${PORT}                                        ║`);
  console.log('║                                                    ║');
  console.log('║   API Endpoints:                                   ║');
  console.log('║   • POST /api/auth/register                        ║');
  console.log('║   • POST /api/auth/login                           ║');
  console.log('║   • GET  /api/users/profile                        ║');
  console.log('║   • GET  /api/products                             ║');
  console.log('║   • POST /api/products                             ║');
  console.log('║                                                    ║');
  console.log('╚════════════════════════════════════════════════════╝');
  console.log('');
});
