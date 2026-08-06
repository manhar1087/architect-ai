/**
 * Standardized Application Error
 * Used to classify and encapsulate backend errors for consistent API responses.
 */
class AppError extends Error {
  constructor(message, statusCode, type, isOperational = true) {
    super(message);
    this.statusCode = statusCode;
    this.type = type; // e.g., 'VALIDATION_ERROR', 'AUTHORIZATION_ERROR', 'NOT_FOUND'
    this.isOperational = isOperational; // true for known handled errors, false for unknown bugs
    Error.captureStackTrace(this, this.constructor);
  }

  static validation(message) {
    return new AppError(message, 400, 'VALIDATION_ERROR');
  }

  static authorization(message = 'Unauthorized access') {
    return new AppError(message, 401, 'AUTHORIZATION_ERROR');
  }

  static forbidden(message = 'Forbidden access') {
    return new AppError(message, 403, 'FORBIDDEN_ERROR');
  }

  static notFound(message = 'Resource not found') {
    return new AppError(message, 404, 'NOT_FOUND');
  }

  static internal(message = 'Internal server error') {
    return new AppError(message, 500, 'INTERNAL_ERROR', false);
  }
}

module.exports = AppError;
