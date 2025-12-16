/**
 * Error Handling Middleware
 * Provides centralized error handling for the API
 */

/**
 * Not Found Middleware
 * Handles requests to undefined routes
 */
const notFound = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
};

/**
 * Error Handler Middleware
 * Handles all errors and sends appropriate response
 */
const errorHandler = (err, req, res, next) => {
  // If status code is 200, change to 500 (internal server error)
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  res.status(statusCode);

  res.json({
    success: false,
    message: err.message,
    // Only show stack trace in development
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
};

module.exports = { notFound, errorHandler };
