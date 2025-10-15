/**
 * Global Error Handler Middleware
 * ================================
 * 
 * Purpose: Centralized error handling for the entire application
 * 
 * How it works:
 * 1. Express automatically calls this middleware when an error occurs
 * 2. Any error thrown in controllers or routes reaches here
 * 3. Logs error details for debugging
 * 4. Sends consistent error response to client
 * 
 * Why global error handler?
 * - Prevents application crashes from unhandled errors
 * - Provides consistent error responses
 * - Centralizes error logging
 * - Hides sensitive error details from clients
 * 
 * Error Flow:
 * Controller throws error → Express catches it → errorHandler processes it → Client receives response
 * 
 * Note: This must be the LAST middleware in app.js (after all routes)
 */

/**
 * Express Error Handler Middleware Function
 * 
 * @param {Error} err - Error object thrown by application
 * @param {Object} req - Express request object (not used but required by Express)
 * @param {Object} res - Express response object (to send error response)
 * @param {Function} next - Next middleware function (not used but required by Express)
 * 
 * How it processes errors:
 * 1. Logs the full error stack trace to console (for developers to debug)
 * 2. Extracts error message from err.message
 * 3. Sets HTTP status to 500 (Internal Server Error)
 * 4. Sends JSON response with success: false and error message
 * 
 * Security Consideration:
 * - In production, you might want to hide detailed error messages
 * - Only show generic "Server error" to prevent information leakage
 * - Log detailed errors to files or monitoring service (not console)
 * 
 * Example Error Flow:
 * try {
 *   await prisma.user.create({ data: invalidData })
 * } catch (error) {
 *   // Error is caught and passed to this handler
 *   // Handler logs it and sends 500 response
 * }
 * 
 * Response format:
 * {
 *   "success": false,
 *   "message": "Error message here"
 * }
 */
export const errorHandler = (err, req, res, next) => {
  // Log the error stack trace to console for debugging
  console.error(err.stack);
  
  // Send error response to client
  res.status(500).json({ success: false, message: err.message || "Server error" });
};
