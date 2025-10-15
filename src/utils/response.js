/**
 * API Response Utility Functions
 * ===============================
 * 
 * Purpose: Provides standardized response format for all API endpoints
 * 
 * Benefits:
 * - Consistent response structure across all endpoints
 * - Easier for frontend to parse responses
 * - Reduces code duplication
 * - Maintains uniform error and success handling
 */

/**
 * Success Response Helper
 * 
 * How it works:
 * 1. Accepts response object (res), data to send, and optional message
 * 2. Sets HTTP status code to 200 (OK)
 * 3. Returns JSON with success: true, message, and data
 * 
 * @param {Object} res - Express response object
 * @param {Object} data - Data to send in response (user info, jobs, etc.)
 * @param {String} message - Success message (default: "Success")
 * 
 * Example usage:
 * success(res, { user: userData }, "User created successfully")
 * 
 * Response format:
 * {
 *   "success": true,
 *   "message": "User created successfully",
 *   "data": { user: {...} }
 * }
 */
export const success = (res, data, message = "Success") =>
  res.status(200).json({ success: true, message, data });

/**
 * Error Response Helper
 * 
 * How it works:
 * 1. Accepts response object (res), error message, and optional status code
 * 2. Sets HTTP status code (default: 500 Internal Server Error)
 * 3. Returns JSON with success: false and error message
 * 
 * @param {Object} res - Express response object
 * @param {String} message - Error message to send (default: "Something went wrong")
 * @param {Number} code - HTTP status code (default: 500)
 * 
 * Common status codes:
 * - 400: Bad Request (validation errors)
 * - 401: Unauthorized (authentication required)
 * - 403: Forbidden (insufficient permissions)
 * - 404: Not Found (resource doesn't exist)
 * - 500: Internal Server Error (unexpected errors)
 * 
 * Example usage:
 * error(res, "User not found", 404)
 * 
 * Response format:
 * {
 *   "success": false,
 *   "message": "User not found"
 * }
 */
export const error = (res, message = "Something went wrong", code = 500) =>
  res.status(code).json({ success: false, message });
