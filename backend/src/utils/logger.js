/**
 * Structured Logger
 * Emits JSON-formatted logs for operational diagnostics and observability.
 */

class Logger {
  static format(level, message, context = {}) {
    // Prevent TypeErrors if context is null and clone to avoid mutating caller object
    const safeContext = context ? { ...context } : {};

    // Avoid exposing sensitive user data
    if (safeContext.password) delete safeContext.password;
    if (safeContext.token) delete safeContext.token;

    return JSON.stringify({
      timestamp: new Date().toISOString(),
      level,
      message,
      ...safeContext
    });
  }

  static info(message, context = {}) {
    console.info(this.format('INFO', message, context));
  }

  static warn(message, context = {}) {
    console.warn(this.format('WARN', message, context));
  }

  static error(message, context = {}) {
    console.error(this.format('ERROR', message, context));
  }
}

module.exports = Logger;
