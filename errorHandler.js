/**
 * Global Express error handling middleware.
 */
function errorHandler(err, req, res, next) {
  console.error(`[${req.method} ${req.originalUrl}] Error:`, err);

  // PostgreSQL unique violation
  if (err.code === '23505') {
    return res.status(409).json({
      error: 'A student with this register number already exists.',
      errors: { register_number: 'Register number must be unique.' },
    });
  }

  // PostgreSQL invalid input syntax (e.g., invalid date or integer)
  if (err.code === '22P02' || err.code === '22007') {
    return res.status(400).json({
      error: 'Invalid data format provided. Please verify date and numeric fields.',
    });
  }

  // PostgreSQL check constraint violation
  if (err.code === '23514') {
    return res.status(400).json({
      error: 'One or more numeric fields are outside the allowed range.',
    });
  }

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    error: err.message || 'An unexpected server error occurred.',
  });
}

module.exports = errorHandler;
