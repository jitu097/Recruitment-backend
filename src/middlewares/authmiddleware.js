/**
 * Authentication and Authorization Middleware
 * ============================================
 * 
 * Purpose: Protect routes and control access based on user authentication and roles
 * 
 * Three-Layer Security System:
 * 1. verifyAuth: Checks if user is logged in (has valid token)
 * 2. adminOnly: Ensures only Admin users can access certain routes
 * 3. applicantOnly: Ensures only Applicant users can access certain routes
 * 
 * Middleware Chain Example:
 * router.post('/admin/job', verifyAuth, adminOnly, createJob)
 * 
 * Flow:
 * Request → verifyAuth (check token) → adminOnly (check role) → createJob (execute controller)
 * 
 * If any middleware fails, request is rejected and controller is never reached
 */

import jwt from "jsonwebtoken";
import { error } from "../utils/response.js";

/**
 * Verify Authentication Middleware
 * 
 * How it works:
 * 1. Extract JWT token from Authorization header
 * 2. Verify token signature and expiration
 * 3. Decode token to get user information
 * 4. Attach user data to req.user for use in controllers
 * 5. Call next() to proceed to next middleware/controller
 * 
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Next middleware function
 * 
 * Authorization Header Format:
 * "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 * 
 * Step-by-step breakdown:
 * 1. req.headers.authorization = "Bearer eyJhbG..." (full header value)
 * 2. .split(" ") = ["Bearer", "eyJhbG..."] (split by space)
 * 3. [1] = "eyJhbG..." (get the token part, index 1)
 * 4. jwt.verify() = { id: 1, userType: "Admin", email: "..." } (decoded payload)
 * 5. req.user = decoded payload (attach to request)
 * 6. next() = proceed to next middleware/controller
 * 
 * Error Scenarios:
 * - No token provided: Return 401 Unauthorized
 * - Invalid token: Return 403 Forbidden
 * - Expired token: Return 403 Forbidden
 * - Tampered token: Return 403 Forbidden
 * 
 * Usage Example:
 * router.get('/jobs', verifyAuth, getAllJobs)
 * // Only users with valid token can access /jobs endpoint
 */
export const verifyAuth = (req, res, next) => {
  // Extract token from Authorization header
  // Optional chaining (?.) prevents error if header is missing
  const token = req.headers.authorization?.split(" ")[1];
  
  // Check if token exists
  if (!token) return error(res, "Unauthorized", 401);

  try {
    // Verify token signature and decode payload
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Attach user data to request object for use in controllers
    // Now controllers can access req.user.id, req.user.userType, etc.
    req.user = decoded;
    
    // Proceed to next middleware or controller
    next();
  } catch {
    // Token verification failed (invalid, expired, or tampered)
    return error(res, "Invalid token", 403);
  }
};

/**
 * Admin Only Middleware
 * 
 * How it works:
 * 1. Check if req.user.userType equals "Admin"
 * 2. If Admin, call next() to proceed
 * 3. If not Admin (Applicant), return 403 Forbidden error
 * 
 * @param {Object} req - Express request object (must have req.user from verifyAuth)
 * @param {Object} res - Express response object
 * @param {Function} next - Next middleware function
 * 
 * Prerequisites:
 * - MUST be used AFTER verifyAuth middleware
 * - Requires req.user to be populated by verifyAuth
 * - If verifyAuth fails, this middleware is never reached
 * 
 * Protected Admin Routes:
 * - POST /admin/job (create job)
 * - GET /admin/job/:job_id (view job with applicants)
 * - GET /admin/applicants (view all users)
 * - GET /admin/applicant/:applicant_id (view applicant profile)
 * 
 * Usage Example:
 * router.post('/admin/job', verifyAuth, adminOnly, createJob)
 * // Ensures only authenticated Admin users can create jobs
 * 
 * Access Control:
 * - Admin user: req.user.userType = "Admin" → next() → Access granted
 * - Applicant user: req.user.userType = "Applicant" → error() → Access denied
 */
export const adminOnly = (req, res, next) => {
  // Check if user type is Admin
  if (req.user.userType !== "Admin") {
    return error(res, "Access denied. Admin only.", 403);
  }
  
  // User is Admin, proceed to next middleware/controller
  next();
};

/**
 * Applicant Only Middleware
 * 
 * How it works:
 * 1. Check if req.user.userType equals "Applicant"
 * 2. If Applicant, call next() to proceed
 * 3. If not Applicant (Admin), return 403 Forbidden error
 * 
 * @param {Object} req - Express request object (must have req.user from verifyAuth)
 * @param {Object} res - Express response object
 * @param {Function} next - Next middleware function
 * 
 * Prerequisites:
 * - MUST be used AFTER verifyAuth middleware
 * - Requires req.user to be populated by verifyAuth
 * 
 * Protected Applicant Routes:
 * - POST /uploadResume (upload resume file)
 * - GET /jobs/apply (apply to a job)
 * 
 * Why restrict these routes?
 * - Only Applicants should upload resumes (Admins don't need resumes)
 * - Only Applicants can apply to jobs (Admins post jobs, don't apply)
 * - Maintains logical separation of user roles
 * 
 * Usage Example:
 * router.post('/uploadResume', verifyAuth, applicantOnly, uploadResume)
 * // Ensures only authenticated Applicant users can upload resumes
 * 
 * Access Control:
 * - Applicant user: req.user.userType = "Applicant" → next() → Access granted
 * - Admin user: req.user.userType = "Admin" → error() → Access denied
 */
export const applicantOnly = (req, res, next) => {
  // Check if user type is Applicant
  if (req.user.userType !== "Applicant") {
    return error(res, "Access denied. Applicant only.", 403);
  }
  
  // User is Applicant, proceed to next middleware/controller
  next();
};
