const AppError = require('../errors/AppError');

/**
 * Global Error Handling Middleware
 * Standardizes error responses sent back to the client.
 */
function errorMiddleware(err, req, res, next) {
  let error = err;

  // Convert generic errors to AppError for standardization, if not already one
  if (!(error instanceof AppError)) {
    // If the error message indicates authorization/forbidden, try to map it.
    // This bridges raw Error instances thrown by our services.
    if (error.message && error.message.toLowerCase().includes('forbidden')) {
      error = AppError.forbidden(error.message);
    } else if (error.message && error.message.toLowerCase().includes('required')) {
      error = AppError.validation(error.message);
    } else if (error.message && error.message.toLowerCase().includes('not found')) {
      error = AppError.notFound(error.message);
    } else {
      // Fallback for unhandled/unexpected errors
      // Note: We avoid exposing internal sensitive details like stack traces in the response
      error = AppError.internal('An unexpected error occurred');

      // In a real scenario with a logger, we would log the original err.stack here
      // console.error(err.stack);
    }
  }

  const responseBody = {
    error: {
      type: error.type,
      message: error.message
    }
  };

  if (res && res.status && res.json) {
    // Express-style response
    res.status(error.statusCode).json(responseBody);
  } else if (res && res.setHeader) {
    // Native Node HTTP ServerResponse fallback
    res.statusCode = error.statusCode;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(responseBody));
  } else {
    // Just in case res is malformed (e.g., in unit tests without mocks)
    if (next) next(error);
  }
}

module.exports = errorMiddleware;
